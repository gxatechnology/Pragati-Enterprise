import Link from "next/link";
import { ArrowRight, CheckCircle2, UserCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Reveal } from "@/components/Reveal";
import { VendorStrip } from "@/components/VendorStrip";
import { SITE_CONFIG } from "@/data/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Us | Pragati Enterprise — Applied Technology Solutions",
  description:
    "Learn about Pragati Enterprise, founded by Pratik Khandelwal in Mumbai. Discover our vision, cloud-enabled surveillance, controller-based Wi-Fi, biometric access, and NAS solutions.",
  path: "/about-us/",
});

const ABOUT_PRODUCT_RANGE = [
  {
    title: "Surveillance Cameras – Wired & Wireless",
    description:
      "Access and monitor your home or office from any part of the world at any time.",
    href: "/cctv-wired-wireless/",
  },
  {
    title: "Controller-Based Wi-Fi Setup",
    description:
      "Manage Wi-Fi usage per user through time limits, data quotas, and speed controls.",
    href: "/wi-fi-set-up/",
  },
  {
    title: "Biometric, Retina & Card-Based Access Control",
    description:
      "Time attendance machines engineered for accurate employee in-and-out verification.",
    href: "/time-attendance/",
  },
  {
    title: "NAS / NVR Network Storage",
    description:
      "Centralized storage over your network for enterprise files and IP video archives.",
    href: "/nas-network-attached-storage/",
  },
];

export default function AboutUsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about-us/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-slate-200 bg-[#F5F7FC] tech-surface-bg py-10 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "About Us" }]} />
          <div className="max-w-3xl space-y-4">
            <p className="inline-flex items-center rounded-full border border-indigo-200/80 bg-white px-3 py-1 text-xs font-semibold text-[#39236C]">
              About Pragati Enterprise
            </p>
            <h1 className="text-[1.75rem] leading-[1.18] sm:text-4xl font-bold text-[#111827]">
              Applied Technology Built on{" "}
              <span className="text-brand-gradient">Integrity, Simplicity</span> &amp; Continuous
              Innovation
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed">
              Pragati Enterprise is a growing applied technology organization distinguished by
              practical engineering ideas and real-world deployment of safety, surveillance, and
              workplace booster tools.
            </p>
          </div>
        </div>
      </section>

      {/* Company Introduction & Vision */}
      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <Reveal className="lg:col-span-7 space-y-5 text-slate-600 leading-relaxed">
              <h2 className="text-2xl font-bold text-[#111827]">
                Who <span className="text-brand-gradient">We Are</span>
              </h2>
              <p>
                Rooted in traditional values of steady growth and sustenance, Pragati Enterprise
                simultaneously advances with a modern approach—bringing current technology to match
                the pace and requirements of today&apos;s fast-moving world.
              </p>
              <p>
                We envision technical empowerment from corporate enterprises to everyday users
                through technically advanced safety, surveillance, and productivity tools
                applicable in day-to-day life for uninterrupted growth and sharp vigilance.
              </p>

              <div className="pt-4">
                <h2 className="text-2xl font-bold text-[#111827] mb-3">
                  Unique <span className="text-[#39236C]">Operational Advantage</span>
                </h2>
                <p>
                  The simplicity of our installation and system operation enables customers to focus
                  on their core business without investing unnecessary time learning complex tools.
                  Hassle-free usage delivers a superior technology experience and keeps organizations
                  operating ahead of schedule.
                </p>
              </div>
            </Reveal>

            <div className="lg:col-span-5 space-y-6">
              <Reveal>
                <div className="card-3d rounded-xl border border-slate-200 bg-[#F5F7FC] p-6">
                  <div className="mb-3 h-1 w-10 rounded-full bg-gradient-to-r from-[#39236C] to-[#244BD7]" aria-hidden="true" />
                  <h2 className="text-lg font-bold text-[#111827] mb-4">
                    Vision of Pragati Enterprise
                  </h2>
                  <ul className="space-y-3">
                    {SITE_CONFIG.vision.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#111827]">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#244BD7] mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delayMs={80}>
                <div className="card-3d rounded-xl border border-slate-200 bg-white p-6">
                  <div className="flex items-center gap-2.5 text-[#39236C] mb-3">
                    <UserCheck className="h-5 w-5" aria-hidden="true" />
                    <h2 className="text-lg font-bold text-[#111827]">
                      {SITE_CONFIG.founder.name} — Founder
                    </h2>
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#244BD7] mb-3">
                    {SITE_CONFIG.founder.education}
                  </p>
                  <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                    {SITE_CONFIG.founder.bio.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" aria-hidden="true" />

      {/* Product Range & Cloud Computing Focus */}
      <section className="bg-[#F5F7FC] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111827]">
              24 x 7 Product Range &amp;{" "}
              <span className="text-brand-gradient">Cloud-Enabled Architecture</span>
            </h2>
            <p className="mt-2 text-slate-600 leading-relaxed">
              The pace of modern business demands 24 x 7 serving products and services. Cloud
              computing is a dynamic enabler for surveillance and virtual infrastructure needs—and
              Pragati Enterprise applies this technology across multiple operational uses:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ABOUT_PRODUCT_RANGE.map((item, idx) => (
              <Reveal key={item.title} delayMs={idx * 60} className="h-full">
                <Link
                  href={item.href}
                  className="card-3d group h-full rounded-xl border border-slate-200 bg-white p-6 hover:border-[#244BD7] flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-lg font-bold text-[#111827] group-hover:text-[#244BD7]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#244BD7]">
                    Explore Solution{" "}
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <VendorStrip />
    </>
  );
}
