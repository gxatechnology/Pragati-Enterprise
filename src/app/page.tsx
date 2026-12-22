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
import { HeroCarousel } from "@/components/HeroCarousel";
import { LazyEnquiryForm } from "@/components/LazyEnquiryForm";
import { Reveal } from "@/components/Reveal";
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
      {/* Hero Section — Compact Mobile First-Screen + Layered Tech Surface */}
      <section className="relative border-b border-slate-200 bg-white tech-surface-bg py-7 sm:py-12 lg:py-20 overflow-hidden">
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute inset-0 opacity-[0.04]"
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-[#F5F7FC] px-3 py-1 text-xs font-semibold text-[#39236C]">
                <span className="h-2 w-2 rounded-full bg-[#C83228]" aria-hidden="true" />
                <span>Applied Technology Solutions • Mumbai</span>
              </div>

              <h1 className="text-[1.72rem] leading-[1.18] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.13] font-bold text-[#111827]">
                Enterprise{" "}
                <span className="text-brand-gradient">Surveillance, Networking</span> &amp; Smart
                Automation Infrastructure
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed max-w-xl">
                Pragati Enterprise equips businesses and homes with wired and wireless CCTV,
                controller-based Wi-Fi, NAS storage, biometric access, EPABX voice systems, POS
                inventory control, and Z-Wave automation.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-0.5">
                <Link
                  href="/services/"
                  className="btn-brand-gradient inline-flex items-center gap-2 rounded-md px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-semibold text-white"
                >
                  Explore Services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact-us/#enquiry-form"
                  className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-semibold text-[#111827] hover:border-[#244BD7] hover:text-[#244BD7] transition-colors"
                >
                  Request a Quote
                </Link>
              </div>

              <div className="pt-2.5 border-t border-slate-200/80 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#39236C]" aria-hidden="true" />
                  Wired &amp; IP Surveillance
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#244BD7]" aria-hidden="true" />
                  Controller-Based Wi-Fi &amp; NAS
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#39236C]" aria-hidden="true" />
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

      {/* Technology Solutions Grid (All 8 Core Services with 3D Elevation & Stagger) */}
      <section className="bg-[#F5F7FC] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#39236C]">
                Core Capabilities
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#111827]">
                Integrated <span className="text-brand-gradient">Technology Solutions</span>
              </h2>
              <p className="mt-2 text-slate-600">
                Purpose-built hardware and software systems designed for straightforward deployment
                and effortless daily operation.
              </p>
            </div>
            <Link
              href="/services/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#244BD7] hover:underline shrink-0"
            >
              View All Services Overview
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.slug} delayMs={Math.min(idx * 55, 280)} className="h-full">
                <article className="card-3d group flex h-full flex-col rounded-xl border border-slate-200/90 bg-white overflow-hidden hover:border-[#244BD7]/60">
                  <Link
                    href={service.href}
                    aria-label={`View ${service.title}`}
                    className="relative h-44 w-full border-b border-slate-100 bg-gradient-to-b from-[#F5F7FC] to-white p-4 flex items-center justify-center overflow-hidden"
                  >
                    <Image
                      src={service.cardImage}
                      alt={service.cardImageAlt}
                      width={260}
                      height={180}
                      className="max-h-36 w-auto object-contain transition-transform duration-300 ease-out group-hover:scale-[1.06] group-hover:-translate-y-1"
                    />
                  </Link>
                  <div className="p-5 flex-1 flex flex-col">
                    <span className="inline-block self-start rounded bg-[#F5F7FC] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#39236C]">
                      {service.category}
                    </span>
                    <h3 className="mt-2.5 text-base font-bold text-[#111827] group-hover:text-[#244BD7] transition-colors">
                      <Link href={service.href}>{service.title}</Link>
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                      {service.shortSummary}
                    </p>
                    <Link
                      href={service.href}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#244BD7] hover:underline"
                    >
                      <span>Explore {service.shortTitle}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" aria-hidden="true" />

      {/* Company Overview & Why Choose Pragati Enterprise */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <Reveal className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#39236C]">
                Company Overview
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#111827]">
                Rooted in Integrity.{" "}
                <span className="text-brand-gradient">Engineered for Modern Vigilance.</span>
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Pragati Enterprise is an applied technology business combining traditional values of
                dependable growth with modern safety, surveillance, cloud-enabled storage, and
                productivity tools—empowering both corporate teams and individual households.
              </p>
              <div className="rounded-xl border border-slate-200 bg-[#F5F7FC] p-5 space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#39236C]">
                  Our Vision
                </p>
                <ul className="space-y-2">
                  {SITE_CONFIG.vision.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#111827]">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#244BD7] mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/about-us/"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#244BD7] hover:underline"
              >
                Read About Us &amp; Leadership
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>

            <div className="lg:col-span-7">
              <h3 className="text-lg font-bold text-[#111827] mb-5">
                Why Choose <span className="text-[#39236C]">Pragati Enterprise</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {WHY_CHOOSE_POINTS.map((point, idx) => (
                  <Reveal key={point.title} delayMs={idx * 65} className="h-full">
                    <div className="card-3d h-full rounded-xl border border-slate-200 bg-white p-6">
                      <div className="mb-3 h-1 w-10 rounded-full bg-gradient-to-r from-[#39236C] to-[#244BD7]" aria-hidden="true" />
                      <h4 className="text-base font-bold text-[#111827]">{point.title}</h4>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {point.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" aria-hidden="true" />

      {/* Industry Applications */}
      <section className="bg-[#F5F7FC] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#39236C]">
              Deployment Sectors
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#111827]">
              Industry <span className="text-brand-gradient">Applications</span>
            </h2>
            <p className="mt-2 text-slate-600">
              How our surveillance, networking, access control, POS, and automation systems fit
              diverse operational environments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRY_APPLICATIONS.map((app, idx) => (
              <Reveal key={app.sector} delayMs={Math.min(idx * 60, 240)} className="h-full">
                <div className="card-3d h-full rounded-xl border border-slate-200 bg-white p-6 flex flex-col">
                  <div className="flex items-center gap-2.5 text-[#39236C] mb-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5F7FC] text-[#244BD7]">
                      <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-bold text-[#111827]">{app.sector}</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed flex-1">{app.summary}</p>
                  <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap gap-2">
                    {app.relevantServices.map((rel) => (
                      <Link
                        key={rel.href}
                        href={rel.href}
                        className="rounded-md border border-slate-200 bg-[#F5F7FC] px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-[#244BD7] hover:text-[#244BD7] transition-colors"
                      >
                        {rel.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Customer Testimonial */}
      <section className="border-t border-slate-200 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#39236C]">
                Customer Endorsement
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#111827]">
                Verified <span className="text-brand-gradient">Client Feedback</span>
              </h2>
              <blockquote className="rounded-xl border border-slate-200 bg-[#F5F7FC] p-6 sm:p-8 shadow-xs">
                <Quote className="h-7 w-7 text-[#39236C]/50 mb-3" aria-hidden="true" />
                <p className="text-base sm:text-lg text-[#111827] leading-relaxed">
                  &ldquo;{SITE_CONFIG.testimonial.quote}&rdquo;
                </p>
                <footer className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-sm">
                  <div>
                    <p className="font-bold text-[#111827]">
                      {SITE_CONFIG.testimonial.organization}
                    </p>
                    <p className="text-xs text-slate-600">
                      {SITE_CONFIG.testimonial.signatory} • Dated {SITE_CONFIG.testimonial.date}
                    </p>
                  </div>
                  <Link
                    href="/testimonials/"
                    className="text-xs font-semibold text-[#244BD7] hover:underline inline-flex items-center gap-1"
                  >
                    View Original Letter
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </footer>
              </blockquote>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-5">
              <Link
                href="/testimonials/"
                aria-label="View original client testimonial letter"
                className="card-3d block rounded-xl border border-slate-200 bg-[#F5F7FC] p-3 hover:border-[#244BD7]"
              >
                <Image
                  src={SITE_CONFIG.testimonial.image}
                  alt={SITE_CONFIG.testimonial.imageAlt}
                  width={500}
                  height={544}
                  className="mx-auto max-h-80 w-auto rounded object-contain"
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Contact & Enquiry Section */}
      <section className="border-t border-slate-200 bg-[#F5F7FC] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#39236C]">
                  Get in Touch
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#111827]">
                  Discuss Your <span className="text-brand-gradient">Requirement</span>
                </h2>
                <p className="mt-2 text-slate-600 leading-relaxed">
                  Reach out for site surveys, multi-camera CCTV layouts, enterprise Wi-Fi sizing,
                  or turnkey office hardware quotations in Mumbai.
                </p>
              </div>

              <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-[#39236C] mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                      Phone
                    </p>
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="text-base font-bold text-[#111827] hover:text-[#244BD7] tabular-nums"
                    >
                      {SITE_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-[#244BD7] mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                      Email
                    </p>
                    <a
                      href={SITE_CONFIG.contact.emailHref}
                      className="text-base font-medium text-[#111827] hover:text-[#244BD7]"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-[#39236C] mt-0.5" aria-hidden="true" />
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
            </Reveal>

            <Reveal delayMs={80} className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
              <h3 className="text-xl font-bold text-[#111827] mb-1">Request a Quote</h3>
              <p className="text-sm text-slate-600 mb-6">
                Complete the form below and our team will review your requirement.
              </p>
              <LazyEnquiryForm compact />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
