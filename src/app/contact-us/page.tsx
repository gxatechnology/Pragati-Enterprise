import type { Metadata } from "next";
import {
  Building2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LazyEnquiryForm } from "@/components/LazyEnquiryForm";
import { CLIENT_CONTACT } from "@/data/nav";
import { SITE_CONFIG } from "@/data/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Pragati Enterprises | Kanpur Electrical Hardware Manufacturer",
  description:
    "Contact Siddhartha Jain at Pragati Enterprises, New Popular Dharm Kanta, I-13, Ispat Nagar, Saraimita, Kanpur, Uttar Pradesh – 208020. Call +91 80906 88880 or enquire on WhatsApp.",
  path: "/contact-us/",
  ogImage: "/assets/og/contact-og-v36.jpg",
});

export default function ContactUsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact-us/" },
  ]);

  const mapsQueryUrl = SITE_CONFIG.contact.googleMapsUrl;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Header */}
      <section className="border-b border-slate-200 bg-gradient-to-br from-[#F4F6F9] via-white to-[#EEF3FB] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Contact Us" }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1456D8]">
              Contact &amp; Bulk Quotations
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#10233F]">
              Contact <span className="text-[#1456D8]">Pragati Enterprises</span>
            </h1>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-slate-600">
              Reach Mr. {SITE_CONFIG.contact.contactPerson} directly for competitive quotations, bulk quantities, available finishes, and timely dispatch from Kanpur.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Cards + Form */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-slate-200 bg-[#F4F6F9] p-6 space-y-5">
                <div className="border-b border-slate-200 pb-4">
                  <BrandLogo />
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#10233F] text-white">
                    <User className="h-5 w-5 text-[#E5B85C]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Proprietor / Contact Person
                    </p>
                    <p className="text-base font-bold text-[#10233F]">
                      {SITE_CONFIG.contact.contactPerson}
                    </p>
                    <p className="text-xs text-slate-600">Pragati Enterprises</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1456D8] text-white">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Phone &amp; WhatsApp
                    </p>
                    <a
                      href={CLIENT_CONTACT.phoneHref}
                      className="text-base font-bold text-[#10233F] hover:text-[#1456D8]"
                    >
                      {CLIENT_CONTACT.phoneDisplay}
                    </a>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <a
                        href={CLIENT_CONTACT.phoneHref}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#10233F] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#172E52]"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        Call Now
                      </a>
                      <a
                        href={CLIENT_CONTACT.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#16A34A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#15803D]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-slate-200 text-[#1456D8]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Email Address
                    </p>
                    <a
                      href={CLIENT_CONTACT.emailHref}
                      className="text-sm sm:text-base font-bold text-[#10233F] hover:text-[#1456D8] break-all"
                    >
                      {CLIENT_CONTACT.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C79532]/15 text-[#9A6E1B]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Primary Client Address (Kanpur)
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#152238]">
                      {SITE_CONFIG.contact.address.full}
                    </p>
                    <a
                      href={mapsQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#1456D8] hover:text-[#10233F]"
                    >
                      Open Location in Google Maps
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-600">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Directory Address &amp; GSTIN
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-700">
                      Listed on TradeIndia / ExportersIndia: {SITE_CONFIG.contact.directoryAddress.full}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs font-mono font-bold text-[#10233F]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#1456D8]" aria-hidden="true" />
                      GSTIN: {SITE_CONFIG.contact.gstin}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-slate-200 pt-4">
                  <Clock className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {SITE_CONFIG.contact.operatingHoursNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Form Column */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#10233F]">
                  Request a Bulk Order / Price Quotation
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Fill out your product and quantity details below, or send directly via WhatsApp to {CLIENT_CONTACT.phoneDisplay}.
                </p>
                <div className="mt-6">
                  <LazyEnquiryForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
