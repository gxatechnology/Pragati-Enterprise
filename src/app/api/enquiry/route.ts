import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface EnquiryPayload {
  fullName?: string;
  companyName?: string;
  phone?: string;
  email?: string;
  service?: string;
  subject?: string;
  message?: string;
  website?: string; // honeypot
  elapsedMs?: number;
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 8;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(ip);
  if (!bucket || bucket.resetAt < now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (bucket.count >= RATE_LIMIT_MAX) {
    return false;
  }
  bucket.count += 1;
  return true;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      {
        ok: false,
        message: "Too many enquiry requests from your network. Please try again in a few minutes or call +91 99674 35555.",
      },
      { status: 429 }
    );
  }

  let body: EnquiryPayload;
  try {
    body = (await request.json()) as EnquiryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Honeypot and basic bot speed check
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json(
      { ok: false, message: "Submission rejected by spam filter." },
      { status: 400 }
    );
  }
  if (typeof body.elapsedMs === "number" && body.elapsedMs < 800) {
    return NextResponse.json(
      { ok: false, message: "Please review your enquiry details and submit again." },
      { status: 400 }
    );
  }

  const fullName = (body.fullName || "").trim();
  const companyName = (body.companyName || "").trim();
  const phone = (body.phone || "").trim();
  const email = (body.email || "").trim();
  const service = (body.service || "").trim();
  const subject = (body.subject || "").trim();
  const message = (body.message || "").trim();

  const fieldErrors: Record<string, string> = {};
  if (fullName.length < 2 || fullName.length > 120) {
    fieldErrors.fullName = "Please enter your full name (2–120 characters).";
  }
  const phoneDigits = phone.replace(/\D/g, "");
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    fieldErrors.phone = "Please provide a valid 10 to 15 digit phone number.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
    fieldErrors.email = "Please provide a valid email address.";
  }
  if (!service || service.length > 120) {
    fieldErrors.service = "Please select a required service.";
  }
  if (subject.length < 3 || subject.length > 180) {
    fieldErrors.subject = "Please enter a brief subject (3–180 characters).";
  }
  if (message.length < 10 || message.length > 4000) {
    fieldErrors.message = "Please enter your requirement details (10–4000 characters).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please correct the highlighted fields.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpSecure = process.env.SMTP_SECURE === "true";
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const fromEmail = process.env.ENQUIRY_FROM_EMAIL?.trim() || smtpUser || "noreply@pragatient.in";
  const toEmail = process.env.ENQUIRY_TO_EMAIL?.trim() || "pratik@pragatient.in";
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();

  if (!smtpHost && !webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        message:
          "Automated email delivery credentials are not yet configured on this server. Please email pratik@pragatient.in or call +91 99674 35555 directly.",
      },
      { status: 503 }
    );
  }

  if (smtpHost) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpSecure,
        auth: smtpUser && smtpPass ? { user: smtpUser, pass: smtpPass } : undefined,
      });

      const plainBody = [
        "New Website Enquiry — Pragati Enterprise",
        "----------------------------------------",
        `Name: ${fullName}`,
        `Company: ${companyName || "Not specified"}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Service: ${service}`,
        `Subject: ${subject}`,
        "",
        "Message:",
        message,
      ].join("\n");

      const htmlBody = `
        <h2>New Website Enquiry — Pragati Enterprise</h2>
        <table cellpadding="6" cellspacing="0" border="1" style="border-collapse:collapse;border-color:#e2e8f0;font-family:sans-serif;font-size:14px;">
          <tr><td><strong>Full Name</strong></td><td>${escapeHtml(fullName)}</td></tr>
          <tr><td><strong>Company</strong></td><td>${escapeHtml(companyName || "Not specified")}</td></tr>
          <tr><td><strong>Phone</strong></td><td>${escapeHtml(phone)}</td></tr>
          <tr><td><strong>Email</strong></td><td>${escapeHtml(email)}</td></tr>
          <tr><td><strong>Required Service</strong></td><td>${escapeHtml(service)}</td></tr>
          <tr><td><strong>Subject</strong></td><td>${escapeHtml(subject)}</td></tr>
        </table>
        <h3 style="font-family:sans-serif;font-size:15px;">Requirement Details</h3>
        <p style="font-family:sans-serif;font-size:14px;white-space:pre-line;">${escapeHtml(message)}</p>
      `;

      await transporter.sendMail({
        from: fromEmail,
        to: toEmail,
        replyTo: email,
        subject: `[Pragati Enterprise Enquiry] ${subject}`,
        text: plainBody,
        html: htmlBody,
      });
    } catch (error) {
      console.error("SMTP enquiry delivery error:", error);
      return NextResponse.json(
        {
          ok: false,
          message:
            "Unable to dispatch email through the configured mail server. Please contact pratik@pragatient.in or +91 99674 35555 directly.",
        },
        { status: 502 }
      );
    }
  }

  if (webhookUrl) {
    try {
      const hookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "pragatient.in",
          submittedAt: new Date().toISOString(),
          fullName,
          companyName,
          phone,
          email,
          service,
          subject,
          message,
        }),
      });
      if (!hookRes.ok) {
        throw new Error(`Webhook responded with status ${hookRes.status}`);
      }
    } catch (error) {
      console.error("Webhook enquiry delivery error:", error);
      if (!smtpHost) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "Enquiry webhook delivery failed. Please contact pratik@pragatient.in or +91 99674 35555 directly.",
          },
          { status: 502 }
        );
      }
    }
  }

  return NextResponse.json(
    {
      ok: true,
      message: "Thank you. Your enquiry has been sent to Pragati Enterprise.",
    },
    { status: 200 }
  );
}

export async function GET() {
  return NextResponse.json(
    { ok: false, message: "Method Not Allowed" },
    { status: 405 }
  );
}
