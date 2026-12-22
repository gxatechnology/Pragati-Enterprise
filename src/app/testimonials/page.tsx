import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileCheck2, Quote } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Reveal } from "@/components/Reveal";
import { SITE_CONFIG } from "@/data/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Testimonials | Pragati Enterprise — Verified Client Endorsements",
  description:
    "Read verified customer feedback and view the signed appreciation letter endorsing Pragati Enterprise CCTV surveillance installations across all stores.",
  path: "/testimonials/",
  ogImage: "/assets/testimonials/foresight-vision-care-letter.webp",
});

export default function TestimonialsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Testimonials", path: "/testimonials/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-slate-200 bg-[#F5F7FC] tech-surface-bg py-10 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Testimonials" }]} />
          <div className="max-w-3xl space-y-3">
            <p className="inline-flex items-center rounded-full border border-indigo-200/80 bg-white px-3 py-1 text-xs font-semibold text-[#39236C]">
              Client Trust
            </p>
            <h1 className="text-[1.75rem] leading-[1.18] sm:text-4xl font-bold text-[#111827]">
              Verified <span className="text-brand-gradient">Client Testimonials</span>
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-slate-600">
              Verified client endorsement preserved directly from Pragati Enterprise&apos;s
              official records.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Transcribed Testimonial */}
            <Reveal className="lg:col-span-6 space-y-6">
              <div className="card-3d rounded-xl border border-slate-200 bg-[#F5F7FC] p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#39236C] mb-4">
                  <FileCheck2 className="h-4 w-4 text-[#244BD7]" aria-hidden="true" />
                  <span>{SITE_CONFIG.testimonial.subject}</span>
                </div>

                <Quote className="h-8 w-8 text-[#39236C]/40 mb-3" aria-hidden="true" />

                <blockquote className="space-y-4 text-[#111827] leading-relaxed">
                  <p>
                    &ldquo;We want you to know that we have installed a CCTV camera from Pragati
                    Enterprises in all our stores &amp; we are very pleased with the quality of
                    service of your company provides. We sincerely appreciate your responsiveness
                    and the way you conduct business.&rdquo;
                  </p>
                  <p>
                    &ldquo;We have recommended your company to others because of our satisfaction
                    with your service. We look forward to doing business with you for years to
                    come.&rdquo;
                  </p>
                </blockquote>

                <div className="mt-6 pt-5 border-t border-slate-200 text-sm">
                  <p className="font-bold text-[#111827]">
                    {SITE_CONFIG.testimonial.organization}
                  </p>
                  <p className="text-slate-600 mt-0.5">
                    {SITE_CONFIG.testimonial.signatory} ({SITE_CONFIG.testimonial.shortOrg})
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    Date: {SITE_CONFIG.testimonial.date}
                  </p>
                </div>
              </div>

              <div className="card-3d rounded-xl border border-slate-200 bg-white p-6 space-y-3">
                <h2 className="text-lg font-bold text-[#111827]">
                  Planning a Surveillance or Network Rollout?
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Speak directly with our team for multi-store CCTV deployments, Wi-Fi setups, or
                  office technology infrastructure.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    href="/cctv-wired-wireless/"
                    className="btn-brand-gradient inline-flex items-center gap-1.5 rounded-md px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    Explore CCTV Solutions
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact-us/#enquiry-form"
                    className="inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#111827] hover:border-[#244BD7] hover:text-[#244BD7]"
                  >
                    Request a Quote
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Original Testimonial Letter Scan */}
            <Reveal delayMs={80} className="lg:col-span-6">
              <figure className="card-3d rounded-xl border border-slate-200 bg-[#F5F7FC] p-4">
                <Image
                  src={SITE_CONFIG.testimonial.image}
                  alt={SITE_CONFIG.testimonial.imageAlt}
                  width={1200}
                  height={1306}
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="w-full h-auto rounded-lg border border-slate-200 bg-white"
                />
                <figcaption className="mt-3 text-xs text-slate-600 text-center">
                  Original signed appreciation letter from Foresight Vision Care Company (Private)
                  Limited, dated 11th August, 2014.
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
