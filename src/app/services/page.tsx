import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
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

      <section className="border-b border-slate-200 bg-[#F6F8FB] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Services" }]} />
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3D286B]">
              Solutions Portfolio
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
              All Technology Solutions &amp; Services
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Comprehensive applied technology infrastructure spanning surveillance, enterprise
              wireless networking, centralized storage, biometric attendance, voice communication,
              retail POS, smart home automation, and office workstations.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {SERVICES.map((service) => (
            <article
              key={service.slug}
              className="rounded-lg border border-slate-200 bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-200 bg-[#F6F8FB] p-6 flex items-center justify-center">
                <Image
                  src={service.cardImage}
                  alt={service.cardImageAlt}
                  width={300}
                  height={220}
                  className="max-h-48 w-auto object-contain"
                />
              </div>
              <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#3D286B]">
                    {service.category}
                  </p>
                  <h2 className="mt-1 text-2xl font-bold text-slate-900">
                    <Link href={service.href} className="hover:text-[#1D4ED8] transition-colors">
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
                          className="h-4 w-4 shrink-0 text-[#1D4ED8] mt-0.5"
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
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#1D4ED8] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF] transition-colors"
                  >
                    View {service.shortTitle} Details
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact-us/#enquiry-form"
                    className="text-sm font-semibold text-slate-700 hover:text-[#1D4ED8]"
                  >
                    Request a Quote
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <VendorStrip />
    </>
  );
}
