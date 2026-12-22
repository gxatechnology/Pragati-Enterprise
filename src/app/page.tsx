import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  ShieldCheck,
} from "lucide-react";
import { LazyEnquiryForm } from "@/components/LazyEnquiryForm";
import { HeroCarousel } from "@/components/HeroCarousel";
import { VendorStrip } from "@/components/VendorStrip";
import { SERVICES } from "@/data/services";
import {
  INDUSTRY_APPLICATIONS,
  SITE_CONFIG,
  WHY_CHOOSE_POINTS,
} from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Pragati Enterprise | CCTV Surveillance, Enterprise Wi-Fi, NAS, EPABX & Automation",
  description:
    "Pragati Enterprise delivers wired & wireless CCTV surveillance, controller-based Wi-Fi setups, NAS storage, biometric time attendance, EPABX intercoms, POS & inventory software, home automation, and office peripherals in Mumbai.",
  path: "/",
  ogImage: "/assets/banners/surveillance-systems-banner.webp",
});

export default function HomePage() {
  const whatsappHref = SITE_CONFIG.contact.whatsappNumber
    ? `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
        "Hello Pragati Enterprise, I would like to request a quote."
      )}`
    : null;

  return (
    <>
      {/* Hero Section */}
      <section className="relative border-b border-slate-200 bg-white py-14 lg:py-20 overflow-hidden">
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute inset-0 opacity-[0.045]"
        >
          <Image
            src="/assets/company/tech-network-backdrop.webp"
            alt=""
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded border border-slate-200 bg-[#F6F8FB] px-3 py-1.5 text-xs font-semibold text-[#3D286B]">
                <span className="h-2 w-2 rounded-full bg-[#C83228]" aria-hidden="true" />
                <span>Applied Technology Solutions • Mumbai</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-bold text-slate-900 leading-[1.15]">
                Enterprise Surveillance, Networking &amp; Smart Automation Infrastructure
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Pragati Enterprise empowers businesses and residences with reliable wired and
                wireless CCTV, controller-based Wi-Fi, NAS network storage, biometric access,
                EPABX voice systems, POS inventory control, and Z-Wave automation.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/services/"
                  className="inline-flex items-center gap-2 rounded-md bg-[#1D4ED8] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1E40AF] transition-colors"
                >
                  Explore Services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact-us/#enquiry-form"
                  className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50 transition-colors"
                >
                  Request a Quote
                </Link>
              </div>

              <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#3D286B]" aria-hidden="true" />
                  Wired &amp; IP Surveillance
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#3D286B]" aria-hidden="true" />
                  Controller-Based Wi-Fi &amp; NAS
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#3D286B]" aria-hidden="true" />
                  24 x 7 Applied Technology
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroCarousel />
            </div>
          </div>
        </div>
      </section>

      {/* Reliable Vendors Strip */}
      <VendorStrip />

      {/* Technology Solutions Grid (All 8 Core Services) */}
      <section className="bg-[#F6F8FB] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#3D286B]">
                Core Capabilities
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900">
                Integrated Technology Solutions
              </h2>
              <p className="mt-2 text-slate-600">
                Purpose-built hardware and software systems designed for straightforward deployment
                and effortless daily operation.
              </p>
            </div>
            <Link
              href="/services/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline shrink-0"
            >
              View All Services Overview
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service) => (
              <article
                key={service.slug}
                className="group flex flex-col rounded-lg border border-slate-200 bg-white overflow-hidden hover:border-[#1D4ED8] transition-colors"
              >
                <Link
                  href={service.href}
                  aria-label={`View ${service.title}`}
                  className="relative h-44 w-full border-b border-slate-100 bg-white p-4 flex items-center justify-center"
                >
                  <Image
                    src={service.cardImage}
                    alt={service.cardImageAlt}
                    width={260}
                    height={180}
                    className="max-h-36 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                    {service.category}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-slate-900 group-hover:text-[#1D4ED8]">
                    <Link href={service.href}>{service.title}</Link>
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                    {service.shortSummary}
                  </p>
                  <Link
                    href={service.href}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
                  >
                    Explore {service.shortTitle}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Company Overview & Why Choose Pragati Enterprise */}
      <section className="border-t border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#3D286B]">
                Company Overview
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Rooted in Integrity. Engineered for Modern Vigilance.
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Pragati Enterprise is an applied technology business combining traditional values of
                dependable growth with modern safety, surveillance, cloud-enabled storage, and
                productivity tools—empowering both corporate teams and individual households.
              </p>
              <div className="rounded-lg border border-slate-200 bg-[#F6F8FB] p-5 space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Our Vision
                </p>
                <ul className="space-y-2">
                  {SITE_CONFIG.vision.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-800">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#1D4ED8] mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/about-us/"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
              >
                Read About Us &amp; Leadership
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <h3 className="text-lg font-bold text-slate-900 mb-5">
                Why Choose Pragati Enterprise
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {WHY_CHOOSE_POINTS.map((point) => (
                  <div
                    key={point.title}
                    className="rounded-lg border border-slate-200 bg-white p-6"
                  >
                    <h4 className="text-base font-bold text-slate-900">{point.title}</h4>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Applications */}
      <section className="border-t border-slate-200 bg-[#F6F8FB] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3D286B]">
              Deployment Sectors
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900">
              Industry Applications
            </h2>
            <p className="mt-2 text-slate-600">
              How our surveillance, networking, access control, POS, and automation systems fit
              diverse operational environments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRY_APPLICATIONS.map((app) => (
              <div
                key={app.sector}
                className="rounded-lg border border-slate-200 bg-white p-6 flex flex-col"
              >
                <div className="flex items-center gap-2.5 text-[#3D286B] mb-3">
                  <Building2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <h3 className="text-base font-bold text-slate-900">{app.sector}</h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed flex-1">{app.summary}</p>
                <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap gap-2">
                  {app.relevantServices.map((rel) => (
                    <Link
                      key={rel.href}
                      href={rel.href}
                      className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                    >
                      {rel.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Customer Testimonial */}
      <section className="border-t border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#3D286B]">
                Customer Endorsement
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Verified Client Feedback
              </h2>
              <blockquote className="rounded-lg border border-slate-200 bg-[#F6F8FB] p-6 sm:p-8">
                <Quote className="h-7 w-7 text-[#3D286B]/50 mb-3" aria-hidden="true" />
                <p className="text-base sm:text-lg text-slate-800 leading-relaxed">
                  &ldquo;{SITE_CONFIG.testimonial.quote}&rdquo;
                </p>
                <footer className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-sm">
                  <div>
                    <p className="font-bold text-slate-900">
                      {SITE_CONFIG.testimonial.organization}
                    </p>
                    <p className="text-xs text-slate-600">
                      {SITE_CONFIG.testimonial.signatory} • Dated {SITE_CONFIG.testimonial.date}
                    </p>
                  </div>
                  <Link
                    href="/testimonials/"
                    className="text-xs font-semibold text-[#1D4ED8] hover:underline inline-flex items-center gap-1"
                  >
                    View Original Letter
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </footer>
              </blockquote>
            </div>

            <div className="lg:col-span-5">
              <Link
                href="/testimonials/"
                className="block rounded-lg border border-slate-200 bg-[#F6F8FB] p-3 hover:border-[#1D4ED8] transition-colors"
              >
                <Image
                  src={SITE_CONFIG.testimonial.image}
                  alt={SITE_CONFIG.testimonial.imageAlt}
                  width={500}
                  height={544}
                  className="mx-auto max-h-80 w-auto rounded object-contain"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Enquiry Section */}
      <section className="border-t border-slate-200 bg-[#F6F8FB] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#3D286B]">
                  Get in Touch
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900">
                  Discuss Your Requirement
                </h2>
                <p className="mt-2 text-slate-600 leading-relaxed">
                  Reach out for site surveys, multi-camera CCTV layouts, enterprise Wi-Fi sizing,
                  or turnkey office hardware quotations in Mumbai.
                </p>
              </div>

              <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-6">
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-[#3D286B] mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                      Phone
                    </p>
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="text-base font-bold text-slate-900 hover:text-[#1D4ED8] tabular-nums"
                    >
                      {SITE_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-[#3D286B] mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                      Email
                    </p>
                    <a
                      href={SITE_CONFIG.contact.emailHref}
                      className="text-base font-medium text-slate-900 hover:text-[#1D4ED8]"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-[#3D286B] mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                      Office Address
                    </p>
                    <address className="not-italic text-sm text-slate-700 leading-relaxed mt-0.5">
                      {SITE_CONFIG.contact.address.full}
                    </address>
                  </div>
                </div>

                {whatsappHref && (
                  <div className="pt-2">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-emerald-600 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-900 hover:bg-emerald-100"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      WhatsApp Enquiry
                    </a>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
              <h3 className="text-xl font-bold text-slate-900 mb-1">Request a Quote</h3>
              <p className="text-sm text-slate-600 mb-6">
                Complete the form below and our team will review your requirement.
              </p>
              <LazyEnquiryForm compact />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
