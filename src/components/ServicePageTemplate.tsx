import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LazyEnquiryForm } from "@/components/LazyEnquiryForm";
import { Reveal } from "@/components/Reveal";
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
      <section className="border-b border-slate-200 bg-[#F5F7FC] tech-surface-bg py-10 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Services", href: "/services/" },
              { label: service.title },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <p className="inline-flex items-center rounded-full border border-indigo-200/80 bg-white px-3 py-1 text-xs font-semibold text-[#39236C]">
                {service.category}
              </p>
              <h1 className="text-[1.75rem] leading-[1.18] sm:text-4xl lg:text-[2.65rem] font-bold text-[#111827]">
                <span className="text-brand-gradient">{service.title}</span>
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {service.shortSummary}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#service-enquiry"
                  className="btn-brand-gradient inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold text-white"
                >
                  Request a Quote
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#111827] hover:border-[#244BD7] hover:text-[#244BD7] transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#39236C]" aria-hidden="true" />
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="float-subtle relative overflow-hidden rounded-xl border border-slate-200 bg-white p-3 shadow-[0_14px_32px_-14px_rgba(57,35,108,0.22)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#F5F7FC]">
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
      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <Reveal className="lg:col-span-7 space-y-5">
              <h2 className="text-2xl font-bold text-[#111827]">
                Solution <span className="text-brand-gradient">Overview</span>
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                {service.introParagraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delayMs={80} className="lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-[#F5F7FC] p-6">
                <div className="mb-3 h-1 w-10 rounded-full bg-gradient-to-r from-[#39236C] to-[#244BD7]" aria-hidden="true" />
                <h2 className="text-lg font-bold text-[#111827] mb-4">
                  Key Technical Capabilities
                </h2>
                <ul className="space-y-3">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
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
          </div>
        </div>
      </section>

      <div className="section-divider" aria-hidden="true" />

      {/* Product Categories & Gallery */}
      <section className="bg-[#F5F7FC] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111827]">
              Systems &amp; <span className="text-brand-gradient">Product Categories</span>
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
            {service.products.map((product, idx) => (
              <Reveal key={product.name} delayMs={Math.min(idx * 60, 240)} className="h-full">
                <article className="card-3d group flex h-full flex-col rounded-xl border border-slate-200 bg-white overflow-hidden">
                  {product.image && (
                    <div className="relative h-52 w-full border-b border-slate-100 bg-gradient-to-b from-[#F5F7FC] to-white p-4 flex items-center justify-center overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.imageAlt || product.name}
                        width={360}
                        height={220}
                        className="max-h-44 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.05]"
                      />
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-lg font-bold text-[#111827]">{product.name}</h3>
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
                            <span className="h-1.5 w-1.5 rounded-full bg-[#39236C]" aria-hidden="true" />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Technical Protocols Comparison (e.g. Home Automation) */}
      {service.technicalProtocols && service.technicalProtocols.length > 0 && (
        <section className="border-t border-slate-200 bg-white py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8">
              <h2 className="text-2xl font-bold text-[#111827]">
                Automation Protocols &amp; <span className="text-brand-gradient">Technology Comparison</span>
              </h2>
              <p className="mt-2 text-slate-600">
                Understanding how leading communication standards compare for Indian residential and commercial properties.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {service.technicalProtocols.map((proto, idx) => (
                <Reveal key={proto.title} delayMs={idx * 60} className="h-full">
                  <div className="card-3d h-full rounded-xl border border-slate-200 bg-[#F5F7FC] p-6">
                    <h3 className="text-base font-bold text-[#39236C]">{proto.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {proto.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Benefits & Applications */}
      <section className="border-t border-slate-200 bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal className="h-full">
              <div className="card-3d h-full rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
                <h2 className="text-xl font-bold text-[#111827] mb-4">Operational Benefits</h2>
                <ul className="space-y-3">
                  {service.benefits.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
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

            <Reveal delayMs={80} className="h-full">
              <div className="card-3d h-full rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
                <h2 className="text-xl font-bold text-[#111827] mb-4">Deployment Environments</h2>
                <ul className="space-y-3">
                  {service.applications.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <span
                        className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#39236C]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="border-t border-slate-200 bg-[#F5F7FC] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <h2 className="text-2xl font-bold text-[#111827]">
              Related <span className="text-brand-gradient">Solutions</span>
            </h2>
            <Link
              href="/services/"
              className="text-sm font-semibold text-[#244BD7] hover:underline inline-flex items-center gap-1"
            >
              View All Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((rel, idx) => (
              <Reveal key={rel.slug} delayMs={idx * 60} className="h-full">
                <Link
                  href={rel.href}
                  className="card-3d group h-full rounded-xl border border-slate-200 bg-white p-5 hover:border-[#244BD7] flex flex-col"
                >
                  <div className="h-32 w-full flex items-center justify-center rounded-lg bg-[#F5F7FC] mb-4 p-3">
                    <Image
                      src={rel.cardImage}
                      alt={rel.cardImageAlt}
                      width={200}
                      height={120}
                      className="max-h-24 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.05]"
                    />
                  </div>
                  <h3 className="text-base font-bold text-[#111827] group-hover:text-[#244BD7]">
                    {rel.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 line-clamp-2 flex-1">
                    {rel.shortSummary}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#244BD7]">
                    Explore {rel.shortTitle} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Service Quote / Enquiry Section */}
      <section id="service-enquiry" className="border-t border-slate-200 bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-5 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#111827]">
                Request a Quote for <span className="text-brand-gradient">{service.shortTitle}</span>
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Share your site details or technical requirements and Pragati Enterprise will prepare
                a tailored hardware and installation recommendation.
              </p>
              <div className="rounded-xl border border-slate-200 bg-[#F5F7FC] p-5 space-y-3 text-sm">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Call Directly
                  </p>
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="mt-1 inline-flex items-center gap-2 font-semibold text-[#111827] hover:text-[#244BD7] tabular-nums"
                  >
                    <Phone className="h-4 w-4 text-[#39236C]" aria-hidden="true" />
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Email
                  </p>
                  <a
                    href={SITE_CONFIG.contact.emailHref}
                    className="mt-1 inline-flex items-center gap-2 font-medium text-[#111827] hover:text-[#244BD7]"
                  >
                    <Mail className="h-4 w-4 text-[#244BD7]" aria-hidden="true" />
                    {SITE_CONFIG.contact.email}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={80} className="lg:col-span-7 rounded-xl border border-slate-200 bg-[#F5F7FC] p-6 sm:p-8 shadow-xs">
              <LazyEnquiryForm defaultService={service.title} compact />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
