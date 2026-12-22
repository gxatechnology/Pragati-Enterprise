import Link from "next/link";
import { ArrowRight, CheckCircle2, UserCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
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

      <section className="border-b border-slate-200 bg-[#F6F8FB] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "About Us" }]} />
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3D286B]">
              About Pragati Enterprise
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Applied Technology Built on Integrity, Simplicity &amp; Continuous Innovation
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Pragati Enterprise is a growing applied technology organization distinguished by
              practical engineering ideas and real-world deployment of safety, surveillance, and
              workplace booster tools.
            </p>
          </div>
        </div>
      </section>

      {/* Company Introduction & Vision */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5 text-slate-600 leading-relaxed">
              <h2 className="text-2xl font-bold text-slate-900">Who We Are</h2>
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
                <h2 className="text-2xl font-bold text-slate-900 mb-3">
                  Unique Operational Advantage
                </h2>
                <p>
                  The simplicity of our installation and system operation enables customers to focus
                  on their core business without investing unnecessary time learning complex tools.
                  Hassle-free usage delivers a superior technology experience and keeps organizations
                  operating ahead of schedule.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-lg border border-slate-200 bg-[#F6F8FB] p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-4">
                  Vision of Pragati Enterprise
                </h2>
                <ul className="space-y-3">
                  {SITE_CONFIG.vision.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-800">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#1D4ED8] mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-2.5 text-[#3D286B] mb-3">
                  <UserCheck className="h-5 w-5" aria-hidden="true" />
                  <h2 className="text-lg font-bold text-slate-900">
                    {SITE_CONFIG.founder.name} — Founder
                  </h2>
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                  {SITE_CONFIG.founder.education}
                </p>
                <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                  {SITE_CONFIG.founder.bio.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Range & Cloud Computing Focus */}
      <section className="border-t border-slate-200 bg-[#F6F8FB] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              24 x 7 Product Range &amp; Cloud-Enabled Architecture
            </h2>
            <p className="mt-2 text-slate-600 leading-relaxed">
              The pace of modern business demands 24 x 7 serving products and services. Cloud
              computing is a dynamic enabler for surveillance and virtual infrastructure needs—and
              Pragati Enterprise applies this technology across multiple operational uses:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ABOUT_PRODUCT_RANGE.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group rounded-lg border border-slate-200 bg-white p-6 hover:border-[#1D4ED8] transition-colors flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#1D4ED8]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8]">
                  Explore Solution <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <VendorStrip />
    </>
  );
}
