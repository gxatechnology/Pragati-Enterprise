import Image from "next/image";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SITE_CONFIG } from "@/data/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact Us | Pragati Enterprise — Goregaon West, Mumbai",
  description:
    "Contact Pragati Enterprise at 209, 2nd Floor, City Centre Mall, S.V. Road, Goregaon West, Mumbai – 400062. Call +91 99674 35555 or email pratik@pragatient.in.",
  path: "/contact-us/",
});

export default function ContactUsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact-us/" },
  ]);

  const whatsappHref = SITE_CONFIG.contact.whatsappNumber
    ? `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
        "Hello Pragati Enterprise, I would like to enquire about your products and services."
      )}`
    : null;

  const mapsQueryUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "209, City Centre Mall, S.V. Road, Goregaon West, Mumbai 400062"
  )}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-slate-200 bg-[#F6F8FB] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Contact Us" }]} />
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3D286B]">
              Get in Touch
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Contact Pragati Enterprise
            </h1>
            <p className="text-base sm:text-lg text-slate-600">
              Reach our Goregaon West, Mumbai office by phone, email, or the project enquiry form
              below.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Verified Contact Channels */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-lg border border-slate-200 bg-[#F6F8FB] p-6 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="h-11 w-11 shrink-0 rounded-md border border-slate-200 bg-white p-2 flex items-center justify-center">
                    <Image
                      src="/assets/icons/contact-phone-icon.webp"
                      alt="Phone icon"
                      width={40}
                      height={40}
                      className="h-7 w-7 object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Give us a call at
                    </p>
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="mt-1 inline-flex items-center gap-2 text-lg font-bold text-slate-900 hover:text-[#1D4ED8] tabular-nums"
                    >
                      <Phone className="h-4 w-4 text-[#3D286B]" aria-hidden="true" />
                      {SITE_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-5 flex items-start gap-4">
                  <div className="h-11 w-11 shrink-0 rounded-md border border-slate-200 bg-white p-2 flex items-center justify-center">
                    <Mail className="h-6 w-6 text-[#3D286B]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Email us at
                    </p>
                    <a
                      href={SITE_CONFIG.contact.emailHref}
                      className="mt-1 block text-base font-semibold text-slate-900 hover:text-[#1D4ED8]"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-5 flex items-start gap-4">
                  <div className="h-11 w-11 shrink-0 rounded-md border border-slate-200 bg-white p-2 flex items-center justify-center">
                    <Image
                      src="/assets/icons/contact-address-icon.webp"
                      alt="Office location icon"
                      width={40}
                      height={33}
                      className="h-7 w-auto object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Business Address
                    </p>
                    <address className="mt-1 not-italic text-sm text-slate-700 leading-relaxed">
                      <strong className="text-slate-900">Pragati Enterprise</strong>
                      <br />
                      {SITE_CONFIG.contact.address.line1},
                      <br />
                      {SITE_CONFIG.contact.address.line2},
                      <br />
                      {SITE_CONFIG.contact.address.city} – {SITE_CONFIG.contact.address.postalCode}.
                    </address>
                    <a
                      href={mapsQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline"
                    >
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      Open Location in Google Maps
                    </a>
                  </div>
                </div>

                {whatsappHref && (
                  <div className="border-t border-slate-200 pt-5">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-emerald-600 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-900 hover:bg-emerald-100"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Start WhatsApp Enquiry
                    </a>
                  </div>
                )}
              </div>

              {/* Location Card */}
              <div className="rounded-lg border border-slate-200 bg-white p-5">
                <h2 className="text-sm font-bold text-slate-900 mb-2">
                  Mumbai Service Location
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  Located at City Centre Mall on S.V. Road in Goregaon West, Mumbai – 400062.
                </p>
                <a
                  href={mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-[#F6F8FB] px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#3D286B]" aria-hidden="true" />
                  Get Directions to City Centre Mall
                </a>
              </div>
            </div>

            {/* Enquiry Form */}
            <div
              id="enquiry-form"
              className="lg:col-span-7 rounded-lg border border-slate-200 bg-[#F6F8FB] p-6 sm:p-8"
            >
              <h2 className="text-2xl font-bold text-slate-900">
                Submit an Enquiry
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 mb-6">
                Fill in your contact details and project requirements below.
              </p>
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
