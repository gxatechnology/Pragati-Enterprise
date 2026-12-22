import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Reveal } from "@/components/Reveal";
import { VendorStrip } from "@/components/VendorStrip";
import { SERVICES } from "@/data/services";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "All Technology Services Overview | Pragati Enterprise",
  description:
    "Explore Pragati Enterprise's complete portfolio: CCTV Surveillance, POS & Inventory Software, EPABX Intercoms, Biometric Time Attendance, Home Automation, Enterprise Wi-Fi, NAS Storage, and Office Peripherals.",
  path: "/services/",
});

export default function ServicesOverviewPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-slate-200 bg-[#F5F7FC] tech-surface-bg py-10 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Services" }]} />
          <div className="max-w-3xl space-y-4">
            <p className="inline-flex items-center rounded-full border border-indigo-200/80 bg-white px-3 py-1 text-xs font-semibold text-[#39236C]">
              Solutions Portfolio
            </p>
            <h1 className="text-[1.75rem] leading-[1.18] sm:text-4xl font-bold text-[#111827]">
              All <span className="text-brand-gradient">Technology Solutions</span> &amp; Services
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed">
              Comprehensive applied technology infrastructure spanning surveillance, enterprise
              wireless networking, centralized storage, biometric attendance, voice communication,
              retail POS, smart home automation, and office workstations.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.slug} delayMs={Math.min(idx * 45, 180)}>
              <article className="card-3d group rounded-xl border border-slate-200 bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-200 bg-gradient-to-b from-[#F5F7FC] to-white p-6 flex items-center justify-center overflow-hidden">
                  <Image
                    src={service.cardImage}
                    alt={service.cardImageAlt}
                    width={300}
                    height={220}
                    className="max-h-48 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.05]"
                  />
                </div>
                <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <span className="inline-block rounded bg-[#F5F7FC] px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-[#39236C]">
                      {service.category}
                    </span>
                    <h2 className="mt-2 text-2xl font-bold text-[#111827]">
                      <Link href={service.href} className="hover:text-[#244BD7] transition-colors">
                        {service.title}
                      </Link>
                    </h2>
                    <p className="mt-2.5 text-slate-600 leading-relaxed">
                      {service.introParagraphs[0]}
                    </p>
                    <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {service.highlights.slice(0, 4).map((hl) => (
                        <li key={hl} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-[#244BD7] mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-4">
                    <Link
                      href={service.href}
                      className="btn-brand-gradient inline-flex items-center gap-1.5 rounded-md px-4 py-2.5 text-sm font-semibold text-white"
                    >
                      View {service.shortTitle} Details
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/contact-us/#enquiry-form"
                      className="text-sm font-semibold text-[#111827] hover:text-[#244BD7]"
                    >
                      Request a Quote
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <VendorStrip />
    </>
  );
}
