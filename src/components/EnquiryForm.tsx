"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { CLIENT_CONTACT, ENQUIRY_PRODUCT_OPTIONS } from "@/data/nav";

interface EnquiryFormProps {
  defaultCategory?: string;
  defaultProduct?: string;
  compact?: boolean;
}

interface FormValues {
  fullName: string;
  businessName: string;
  mobile: string;
  email: string;
  productCategory: string;
  selectedProduct: string;
  quantity: string;
  city: string;
  message: string;
  website: string; // honeypot
}

type FieldErrors = Partial<Record<keyof FormValues, string>>;

export function EnquiryForm({
  defaultCategory = "",
  defaultProduct = "",
  compact = false,
}: EnquiryFormProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    businessName: "",
    mobile: "",
    email: "",
    productCategory: defaultCategory,
    selectedProduct: defaultProduct,
    quantity: "",
    city: "",
    message: defaultProduct
      ? `Interested in bulk order / latest pricing for ${defaultProduct}.`
      : "",
    website: "",
  });

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "not_configured" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [startedAt] = useState<number>(() => Date.now());

  const availableProducts = useMemo(() => {
    if (!values.productCategory) {
      return ENQUIRY_PRODUCT_OPTIONS.flatMap((group) => group.products);
    }
    const found = ENQUIRY_PRODUCT_OPTIONS.find(
      (g) => g.category === values.productCategory
    );
    return found ? found.products : [];
  }, [values.productCategory]);

  const directWhatsAppHref = useMemo(() => {
    const lines = [
      "Hello Pragati Enterprises,",
      "",
      values.selectedProduct
        ? `Product Interest: ${values.selectedProduct}`
        : values.productCategory
        ? `Category Interest: ${values.productCategory}`
        : "Enquiry: Electrical Hardware & Fitting Products",
      values.quantity ? `Estimated Quantity: ${values.quantity}` : null,
      values.fullName ? `Name: ${values.fullName}` : null,
      values.businessName ? `Business: ${values.businessName}` : null,
      values.city ? `City: ${values.city}` : null,
      values.message ? `Details: ${values.message}` : null,
    ].filter(Boolean);

    return `${CLIENT_CONTACT.whatsappBase}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  }, [values]);

  function validate(data: FormValues): FieldErrors {
    const next: FieldErrors = {};
    if (data.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name (at least 2 characters).";
    }
    const digits = data.mobile.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      next.mobile = "Please enter a valid 10 to 15 digit mobile number.";
    }
    if (
      data.email.trim().length > 0 &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())
    ) {
      next.email = "Please enter a valid email address or leave blank.";
    }
    if (!data.productCategory) {
      next.productCategory = "Please select a product category.";
    }
    if (data.quantity.trim().length < 1) {
      next.quantity = "Please enter your estimated quantity or order unit.";
    }
    if (data.message.trim().length < 8) {
      next.message = "Please enter your requirement details (at least 8 characters).";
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
          payload.message ||
            "Your enquiry has been sent to Pragati Enterprises."
        );
        setValues({
          fullName: "",
          businessName: "",
          mobile: "",
          email: "",
          productCategory: defaultCategory,
          selectedProduct: defaultProduct,
          quantity: "",
          city: "",
          message: "",
          website: "",
        });
        return;
      }

      if (payload.fieldErrors) {
        setErrors(payload.fieldErrors);
      }

      if (response.status === 503 || payload.code === "EMAIL_NOT_CONFIGURED") {
        setStatus("not_configured");
        setServerMessage(
          payload.message ||
            `Server email credentials are pending configuration. Please send via WhatsApp or call ${CLIENT_CONTACT.phoneDisplay}.`
        );
        return;
      }

      setStatus("error");
      setServerMessage(
        payload.message ||
          "We could not submit your enquiry right now. Please contact us via WhatsApp or phone."
      );
    } catch {
      setStatus("error");
      setServerMessage(
        `Network error while submitting form. Please call ${CLIENT_CONTACT.phoneDisplay} or send via WhatsApp.`
      );
    }
  }

  const inputBase =
    "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#152238] shadow-xs transition-colors focus:border-[#1456D8] focus:outline-none focus:ring-2 focus:ring-[#1456D8]/20";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={compact ? "space-y-4" : "space-y-5"}
      aria-label="Product and Bulk Order Enquiry Form"
    >
      {/* Honeypot field for bot filtering */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website-field">Website</label>
        <input
          id="website-field"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, website: e.target.value }))
          }
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-semibold text-[#10233F]"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={values.fullName}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, fullName: e.target.value }))
            }
            aria-invalid={Boolean(errors.fullName)}
            className={inputBase}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs font-medium text-red-700" role="alert">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="businessName"
            className="block text-sm font-semibold text-[#10233F]"
          >
            Business / Shop Name
          </label>
          <input
            id="businessName"
            name="businessName"
            type="text"
            autoComplete="organization"
            placeholder="Electrical shop, contractor or firm"
            value={values.businessName}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, businessName: e.target.value }))
            }
            className={inputBase}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="mobile"
            className="block text-sm font-semibold text-[#10233F]"
          >
            Mobile Number <span className="text-red-600">*</span>
          </label>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+91 98XXXXXXXX"
            value={values.mobile}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, mobile: e.target.value }))
            }
            aria-invalid={Boolean(errors.mobile)}
            className={inputBase}
          />
          {errors.mobile && (
            <p className="mt-1 text-xs font-medium text-red-700" role="alert">
              {errors.mobile}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-[#10233F]"
          >
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Optional — name@company.com"
            value={values.email}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, email: e.target.value }))
            }
            aria-invalid={Boolean(errors.email)}
            className={inputBase}
          />
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-red-700" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="productCategory"
            className="block text-sm font-semibold text-[#10233F]"
          >
            Product Category <span className="text-red-600">*</span>
          </label>
          <select
            id="productCategory"
            name="productCategory"
            required
            value={values.productCategory}
            onChange={(e) => {
              const nextCat = e.target.value;
              setValues((prev) => ({
                ...prev,
                productCategory: nextCat,
                selectedProduct: "",
              }));
            }}
            aria-invalid={Boolean(errors.productCategory)}
            className={inputBase}
          >
            <option value="">Select product category...</option>
            {ENQUIRY_PRODUCT_OPTIONS.map((group) => (
              <option key={group.category} value={group.category}>
                {group.category}
              </option>
            ))}
            <option value="Multiple Product Categories">
              Multiple Product Categories
            </option>
          </select>
          {errors.productCategory && (
            <p className="mt-1 text-xs font-medium text-red-700" role="alert">
              {errors.productCategory}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="selectedProduct"
            className="block text-sm font-semibold text-[#10233F]"
          >
            Specific Product
          </label>
          <select
            id="selectedProduct"
            name="selectedProduct"
            value={values.selectedProduct}
            onChange={(e) =>
              setValues((prev) => ({
                ...prev,
                selectedProduct: e.target.value,
              }))
            }
            className={inputBase}
          >
            <option value="">Any / General Category Enquiry</option>
            {availableProducts.map((prod) => (
              <option key={prod} value={prod}>
                {prod}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="quantity"
            className="block text-sm font-semibold text-[#10233F]"
          >
            Required Quantity <span className="text-red-600">*</span>
          </label>
          <input
            id="quantity"
            name="quantity"
            type="text"
            required
            placeholder="e.g., 100 pcs, 500 pcs, 10 cartons"
            value={values.quantity}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, quantity: e.target.value }))
            }
            aria-invalid={Boolean(errors.quantity)}
            className={inputBase}
          />
          {errors.quantity && (
            <p className="mt-1 text-xs font-medium text-red-700" role="alert">
              {errors.quantity}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="city"
            className="block text-sm font-semibold text-[#10233F]"
          >
            City / Delivery Location
          </label>
          <input
            id="city"
            name="city"
            type="text"
            placeholder="e.g., Kanpur, Lucknow, Unnao"
            value={values.city}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, city: e.target.value }))
            }
            className={inputBase}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-semibold text-[#10233F]"
        >
          Order / Requirement Details <span className="text-red-600">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={compact ? 3 : 4}
          placeholder="Specify preferred finish (golden, silver, black, white, multicolor), box size or modular plate size, and dispatch schedule..."
          value={values.message}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, message: e.target.value }))
          }
          aria-invalid={Boolean(errors.message)}
          className={inputBase}
        />
        {errors.message && (
          <p className="mt-1 text-xs font-medium text-red-700" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      {status === "success" && (
        <div
          className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 flex items-start gap-3"
          role="status"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700 mt-0.5" />
          <div>
            <p className="font-semibold">Enquiry Submitted</p>
            <p className="mt-1 text-emerald-800">{serverMessage}</p>
          </div>
        </div>
      )}

      {(status === "not_configured" || status === "error") && (
        <div
          className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950 flex items-start gap-3"
          role="alert"
        >
          <AlertCircle className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" />
          <div className="space-y-2">
            <p className="font-semibold">
              {status === "not_configured"
                ? "Direct WhatsApp or Phone Recommended (SMTP Pending)"
                : "Enquiry Could Not Be Delivered"}
            </p>
            <p className="text-amber-900">{serverMessage}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={directWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#16A34A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#15803D]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Send This Enquiry on WhatsApp
              </a>
              <a
                href={CLIENT_CONTACT.phoneHref}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#10233F] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#172E52]"
              >
                <Phone className="h-3.5 w-3.5" />
                Call {CLIENT_CONTACT.phoneDisplay}
              </a>
              <a
                href={CLIENT_CONTACT.emailHref}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-semibold text-amber-950 hover:bg-amber-100"
              >
                <Mail className="h-3.5 w-3.5" />
                {CLIENT_CONTACT.email}
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#10233F] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#172E52] disabled:opacity-60"
        >
          {status === "submitting" && (
            <Loader2 className="h-4 w-4 animate-spin" />
          )}
          {status === "submitting" ? "Submitting..." : "Submit Bulk Enquiry"}
        </button>

        <a
          href={directWhatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#15803D]"
        >
          <MessageCircle className="h-4 w-4" />
          Enquire on WhatsApp
        </a>
      </div>
    </form>
  );
}
