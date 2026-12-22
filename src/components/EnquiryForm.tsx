"use client";

import { useState, FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Mail, Phone } from "lucide-react";
import { CLIENT_CONTACT, NAV_SERVICES } from "@/data/nav";

interface EnquiryFormProps {
  defaultService?: string;
  compact?: boolean;
}

interface FormValues {
  fullName: string;
  companyName: string;
  phone: string;
  email: string;
  service: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

type FieldErrors = Partial<Record<keyof FormValues, string>>;

export function EnquiryForm({ defaultService = "", compact = false }: EnquiryFormProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    companyName: "",
    phone: "",
    email: "",
    service: defaultService,
    subject: defaultService ? `Enquiry: ${defaultService}` : "",
    message: "",
    website: "",
  });

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "not_configured" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [startedAt] = useState<number>(() => Date.now());

  function validate(data: FormValues): FieldErrors {
    const next: FieldErrors = {};
    if (data.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name (at least 2 characters).";
    }
    const digits = data.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      next.phone = "Please enter a valid 10 to 15 digit phone number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = "Please enter a valid business or personal email address.";
    }
    if (!data.service) {
      next.service = "Please select the service you are enquiring about.";
    }
    if (data.subject.trim().length < 3) {
      next.subject = "Please enter a brief subject for your enquiry.";
    }
    if (data.message.trim().length < 10) {
      next.message = "Please describe your requirement (at least 10 characters).";
    }
    return next;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const fieldErrors = validate(values);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) {
      return;
    }

    setStatus("submitting");
    setServerMessage("");

    try {
      const response = await fetch("/api/enquiry/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          elapsedMs: Date.now() - startedAt,
        }),
      });
      const payload = await response.json();

      if (response.ok && payload.ok) {
        setStatus("success");
        setServerMessage(
          payload.message || "Your enquiry has been received. Pragati Enterprise will respond shortly."
        );
        setValues({
          fullName: "",
          companyName: "",
          phone: "",
          email: "",
          service: defaultService,
          subject: defaultService ? `Enquiry: ${defaultService}` : "",
          message: "",
          website: "",
        });
        return;
      }

      if (payload.fieldErrors) {
        setErrors(payload.fieldErrors);
      }

      if (payload.code === "EMAIL_NOT_CONFIGURED") {
        setStatus("not_configured");
        setServerMessage(
          payload.message ||
            "Automated email dispatch is not yet configured on this server. Please send your enquiry via phone or email below."
        );
        return;
      }

      setStatus("error");
      setServerMessage(
        payload.message || "Unable to submit your enquiry right now. Please contact us directly by phone or email."
      );
    } catch {
      setStatus("error");
      setServerMessage("Network error while submitting your enquiry. Please try again or call us directly.");
    }
  }

  const mailtoSubject = encodeURIComponent(
    values.subject || `Service Enquiry: ${values.service || "Pragati Enterprise"}`
  );
  const mailtoBody = encodeURIComponent(
    `Name: ${values.fullName}\nCompany: ${values.companyName || "N/A"}\nPhone: ${values.phone}\nEmail: ${values.email}\nService: ${values.service}\n\nRequirement:\n${values.message}`
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website-field">Website</label>
        <input
          id="website-field"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => setValues({ ...values, website: e.target.value })}
        />
      </div>

      <div className={`grid grid-cols-1 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"} gap-4`}>
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-slate-800 mb-1.5">
            Full Name <span className="text-[#C83228]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={values.fullName}
            onChange={(e) => setValues({ ...values, fullName: e.target.value })}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none"
            placeholder="Your full name"
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1 text-xs text-red-700" role="alert">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="companyName" className="block text-sm font-medium text-slate-800 mb-1.5">
            Company / Organization Name
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            autoComplete="organization"
            value={values.companyName}
            onChange={(e) => setValues({ ...values, companyName: e.target.value })}
            className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none"
            placeholder="Company or residential name (optional)"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-slate-800 mb-1.5">
            Phone Number <span className="text-[#C83228]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => setValues({ ...values, phone: e.target.value })}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none"
            placeholder="+91 98XXX XXXXX"
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1 text-xs text-red-700" role="alert">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-800 mb-1.5">
            Email Address <span className="text-[#C83228]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none"
            placeholder="name@company.com"
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-xs text-red-700" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className={`grid grid-cols-1 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"} gap-4`}>
        <div>
          <label htmlFor="service" className="block text-sm font-medium text-slate-800 mb-1.5">
            Required Service <span className="text-[#C83228]">*</span>
          </label>
          <select
            id="service"
            name="service"
            required
            value={values.service}
            onChange={(e) => setValues({ ...values, service: e.target.value })}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "service-error" : undefined}
            className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
          >
            <option value="">Select a solution</option>
            {NAV_SERVICES.map((svc) => (
              <option key={svc.slug} value={svc.title}>
                {svc.title}
              </option>
            ))}
            <option value="Multiple Solutions / General Consultation">
              Multiple Solutions / General Consultation
            </option>
          </select>
          {errors.service && (
            <p id="service-error" className="mt-1 text-xs text-red-700" role="alert">
              {errors.service}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-slate-800 mb-1.5">
            Subject <span className="text-[#C83228]">*</span>
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            required
            value={values.subject}
            onChange={(e) => setValues({ ...values, subject: e.target.value })}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "subject-error" : undefined}
            className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none"
            placeholder="Brief summary of your requirement"
          />
          {errors.subject && (
            <p id="subject-error" className="mt-1 text-xs text-red-700" role="alert">
              {errors.subject}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-slate-800 mb-1.5">
          Project / Requirement Details <span className="text-[#C83228]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={compact ? 3 : 4}
          value={values.message}
          onChange={(e) => setValues({ ...values, message: e.target.value })}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none"
          placeholder="Share site location, approximate camera/extension/user count, or hardware requirements..."
        />
        {errors.message && (
          <p id="message-error" className="mt-1 text-xs text-red-700" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-md border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold">Enquiry Dispatched</p>
            <p className="mt-0.5 text-emerald-800">{serverMessage}</p>
          </div>
        </div>
      )}

      {status === "not_configured" && (
        <div
          role="alert"
          className="rounded-md border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">Direct Enquiry Dispatch Required</p>
              <p className="mt-1 text-amber-900">{serverMessage}</p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={`mailto:${CLIENT_CONTACT.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                  className="inline-flex items-center gap-1.5 rounded bg-[#1D4ED8] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Send via Email App ({CLIENT_CONTACT.email})
                </a>
                <a
                  href={CLIENT_CONTACT.phoneHref}
                  className="inline-flex items-center gap-1.5 rounded border border-amber-400 bg-white px-3.5 py-2 text-xs font-semibold text-slate-900 hover:bg-amber-100"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  Call {CLIENT_CONTACT.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold">Submission Failed</p>
            <p className="mt-0.5 text-red-800">{serverMessage}</p>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1D4ED8] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] disabled:opacity-60 cursor-pointer"
        >
          {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          {status === "submitting" ? "Submitting Enquiry..." : "Submit Enquiry"}
        </button>
        <p className="text-xs text-slate-600">
          Direct line:{" "}
          <a href={CLIENT_CONTACT.phoneHref} className="font-medium text-slate-700 hover:text-[#1D4ED8]">
            {CLIENT_CONTACT.phoneDisplay}
          </a>
        </p>
      </div>
    </form>
  );
}
