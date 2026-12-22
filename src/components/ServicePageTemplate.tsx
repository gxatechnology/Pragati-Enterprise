import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LazyEnquiryForm } from "@/components/LazyEnquiryForm";
import { getRelatedServices, ServiceDefinition } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { buildBreadcrumbJsonLd, buildServiceJsonLd } from "@/lib/seo";

export function ServicePageTemplate({ service }: { service: ServiceDefinition }) {
  const related = getRelatedServices(service.relatedSlugs);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services/" },
    { name: service.title, path: service.href },
  ]);

  const serviceJsonLd = buildServiceJsonLd({
    title: service.title,
    description: service.seoDescription,
    path: service.href,
    image: service.heroImage,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Service Hero */}
      <section className="border-b border-slate-200 bg-[#F6F8FB] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Services", href: "/services/" },
              { label: service.title },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="inline-flex items-center rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-[#3D286B]">
                {service.category}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-slate-900 leading-tight">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {service.shortSummary}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#service-enquiry"
                  className="inline-flex items-center gap-2 rounded-md bg-[#1D4ED8] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1E40AF] transition-colors"
                >
                  Request a Quote
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#3D286B]" aria-hidden="true" />
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-lg border border-slate-200 bg-white p-3">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded bg-slate-100">
                  <Image
                    src={service.heroImage}
                    alt={service.heroImageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-contain sm:object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Overview & Core Capabilities */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-2xl font-bold text-slate-900">
                Solution Overview
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                {service.introParagraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg border border-slate-200 bg-[#F6F8FB] p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-4">
                  Key Technical Capabilities
                </h2>
                <ul className="space-y-3">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#1D4ED8] mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories & Gallery */}
      <section className="border-t border-slate-200 bg-[#F6F8FB] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Systems &amp; Product Categories
            </h2>
            <p className="mt-2 text-slate-600">
              Hardware and system components configured for {service.shortTitle} deployments.
            </p>
          </div>

          <div
            className={`grid grid-cols-1 ${
              service.products.length === 1
                ? "md:grid-cols-1 max-w-3xl"
                : service.products.length === 2
                  ? "md:grid-cols-2"
                  : "md:grid-cols-2 lg:grid-cols-3"
            } gap-6`}
          >
            {service.products.map((product) => (
              <article
                key={product.name}
                className="flex flex-col rounded-lg border border-slate-200 bg-white overflow-hidden"
              >
                {product.image && (
                  <div className="relative h-52 w-full border-b border-slate-100 bg-white p-4 flex items-center justify-center">
                    <Image
                      src={product.image}
                      alt={product.imageAlt || product.name}
                      width={360}
                      height={220}
                      className="max-h-44 w-auto object-contain"
                    />
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-slate-900">{product.name}</h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                    {product.description}
                  </p>
                  {product.specs && product.specs.length > 0 && (
                    <ul className="mt-4 pt-4 border-t border-slate-100 space-y-1.5">
                      {product.specs.map((spec) => (
                        <li
                          key={spec}
                          className="flex items-center gap-2 text-xs font-medium text-slate-700"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#3D286B]" aria-hidden="true" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Technical Protocols Comparison (e.g. Home Automation) */}
      {service.technicalProtocols && service.technicalProtocols.length > 0 && (
        <section className="border-t border-slate-200 bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8">
              <h2 className="text-2xl font-bold text-slate-900">
                Automation Protocols &amp; Technology Comparison
              </h2>
              <p className="mt-2 text-slate-600">
                Understanding how leading communication standards compare for Indian residential and commercial properties.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {service.technicalProtocols.map((proto) => (
                <div
                  key={proto.title}
                  className="rounded-lg border border-slate-200 bg-[#F6F8FB] p-6"
                >
                  <h3 className="text-base font-bold text-slate-900">{proto.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {proto.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Benefits & Applications */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-lg border border-slate-200 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-4">Operational Benefits</h2>
              <ul className="space-y-3">
                {service.benefits.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#1D4ED8] mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-slate-200 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-4">Deployment Environments</h2>
              <ul className="space-y-3">
                {service.applications.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#3D286B]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="border-t border-slate-200 bg-[#F6F8FB] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Related Solutions</h2>
            <Link
              href="/services/"
              className="text-sm font-semibold text-[#1D4ED8] hover:underline inline-flex items-center gap-1"
            >
              View All Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={rel.href}
                className="group rounded-lg border border-slate-200 bg-white p-5 hover:border-[#1D4ED8] transition-colors flex flex-col"
              >
                <div className="h-32 w-full flex items-center justify-center rounded bg-slate-50 mb-4 p-3">
                  <Image
                    src={rel.cardImage}
                    alt={rel.cardImageAlt}
                    width={200}
                    height={120}
                    className="max-h-24 w-auto object-contain"
                  />
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-[#1D4ED8]">
                  {rel.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 line-clamp-2 flex-1">
                  {rel.shortSummary}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8]">
                  Explore {rel.shortTitle} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Service Quote / Enquiry Section */}
      <section id="service-enquiry" className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Request a Quote for {service.shortTitle}
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Share your site details or technical requirements and Pragati Enterprise will prepare
                a tailored hardware and installation recommendation.
              </p>
              <div className="rounded-lg border border-slate-200 bg-[#F6F8FB] p-5 space-y-3 text-sm">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Call Directly
                  </p>
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="mt-1 inline-flex items-center gap-2 font-semibold text-slate-900 hover:text-[#1D4ED8] tabular-nums"
                  >
                    <Phone className="h-4 w-4 text-[#3D286B]" aria-hidden="true" />
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Email
                  </p>
                  <a
                    href={SITE_CONFIG.contact.emailHref}
                    className="mt-1 inline-flex items-center gap-2 font-medium text-slate-800 hover:text-[#1D4ED8]"
                  >
                    <Mail className="h-4 w-4 text-[#3D286B]" aria-hidden="true" />
                    {SITE_CONFIG.contact.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-lg border border-slate-200 bg-[#F6F8FB] p-6 sm:p-8">
              <LazyEnquiryForm defaultService={service.title} compact />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
