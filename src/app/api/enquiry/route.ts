import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { SITE_CONFIG } from "@/data/site";

interface EnquiryPayload {
  fullName?: string;
  businessName?: string;
  mobile?: string;
  email?: string;
  productCategory?: string;
  selectedProduct?: string;
  quantity?: string;
  city?: string;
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
        message: `Too many enquiry requests from your network. Please try again in a few minutes or call ${SITE_CONFIG.contact.phoneDisplay}.`,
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
  const businessName = (body.businessName || "").trim();
  const mobile = (body.mobile || "").trim();
  const email = (body.email || "").trim();
  const productCategory = (body.productCategory || "").trim();
  const selectedProduct = (body.selectedProduct || "").trim();
  const quantity = (body.quantity || "").trim();
  const city = (body.city || "").trim();
  const message = (body.message || "").trim();

  const fieldErrors: Record<string, string> = {};
  if (fullName.length < 2 || fullName.length > 120) {
    fieldErrors.fullName = "Please enter your full name (2–120 characters).";
  }
  const phoneDigits = mobile.replace(/\D/g, "");
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    fieldErrors.mobile = "Please provide a valid 10 to 15 digit mobile number.";
  }
  if (email.length > 0 && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160)) {
    fieldErrors.email = "Please provide a valid email address.";
  }
  if (!productCategory || productCategory.length > 140) {
    fieldErrors.productCategory = "Please select a product category.";
  }
  if (quantity.length < 1 || quantity.length > 100) {
    fieldErrors.quantity = "Please enter your estimated required quantity.";
  }
  if (message.length < 8 || message.length > 4000) {
    fieldErrors.message = "Please enter your requirement details (8–4000 characters).";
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
  const fromEmail =
    process.env.ENQUIRY_FROM_EMAIL?.trim() || smtpUser || SITE_CONFIG.contact.email;
  const toEmail =
    process.env.ENQUIRY_TO_EMAIL?.trim() || SITE_CONFIG.contact.email;
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();

  if (!smtpHost && !webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        message: `Automated email delivery is pending SMTP configuration. Please send your enquiry directly via WhatsApp, call ${SITE_CONFIG.contact.phoneDisplay}, or email ${SITE_CONFIG.contact.email}.`,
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
        "New Product / Bulk Order Enquiry — Pragati Enterprises (Kanpur)",
        "------------------------------------------------------------------",
        `Full Name: ${fullName}`,
        `Business Name: ${businessName || "Not specified"}`,
        `Mobile Number: ${mobile}`,
        `Email: ${email || "Not provided"}`,
        `Product Category: ${productCategory}`,
        `Selected Product: ${selectedProduct || "General / Category Enquiry"}`,
        `Required Quantity: ${quantity}`,
        `City: ${city || "Not specified"}`,
        "",
        "Requirement Details:",
        message,
      ].join("\n");

      const htmlBody = `
        <h2>New Product Enquiry — Pragati Enterprises (Kanpur)</h2>
        <table cellpadding="6" cellspacing="0" border="1" style="border-collapse:collapse;border-color:#e2e8f0;font-family:sans-serif;font-size:14px;">
          <tr><td><strong>Full Name</strong></td><td>${escapeHtml(fullName)}</td></tr>
          <tr><td><strong>Business Name</strong></td><td>${escapeHtml(businessName || "Not specified")}</td></tr>
          <tr><td><strong>Mobile Number</strong></td><td>${escapeHtml(mobile)}</td></tr>
          <tr><td><strong>Email</strong></td><td>${escapeHtml(email || "Not provided")}</td></tr>
          <tr><td><strong>Product Category</strong></td><td>${escapeHtml(productCategory)}</td></tr>
          <tr><td><strong>Selected Product</strong></td><td>${escapeHtml(selectedProduct || "General / Category Enquiry")}</td></tr>
          <tr><td><strong>Required Quantity</strong></td><td>${escapeHtml(quantity)}</td></tr>
          <tr><td><strong>City</strong></td><td>${escapeHtml(city || "Not specified")}</td></tr>
        </table>
        <h3 style="font-family:sans-serif;font-size:15px;">Requirement Details</h3>
        <p style="font-family:sans-serif;font-size:14px;white-space:pre-line;">${escapeHtml(message)}</p>
      `;

      await transporter.sendMail({
        from: fromEmail,
        to: toEmail,
        replyTo: email || undefined,
        subject: `[Pragati Enterprises Enquiry] ${selectedProduct || productCategory} (${quantity})`,
        text: plainBody,
        html: htmlBody,
      });
    } catch (error) {
      console.error("SMTP enquiry delivery error:", error);
      return NextResponse.json(
        {
          ok: false,
          message: `Unable to dispatch email through the configured mail server. Please contact ${SITE_CONFIG.contact.email} or ${SITE_CONFIG.contact.phoneDisplay} directly.`,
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
          source: "pragati-enterprises-kanpur",
          submittedAt: new Date().toISOString(),
          fullName,
          businessName,
          mobile,
          email,
          productCategory,
          selectedProduct,
          quantity,
          city,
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
            message: `Enquiry webhook delivery failed. Please contact ${SITE_CONFIG.contact.email} or ${SITE_CONFIG.contact.phoneDisplay} directly.`,
          },
          { status: 502 }
        );
      }
    }
  }

  return NextResponse.json(
    {
      ok: true,
      message: "Thank you. Your enquiry has been sent to Pragati Enterprises.",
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
