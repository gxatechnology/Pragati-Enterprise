import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CATEGORIES } from "@/data/categories";
import { CLIENT_CONTACT } from "@/data/nav";
import { PRODUCTS } from "@/data/products";
import { SITE_CONFIG } from "@/data/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Pragati Enterprises | Electrical Hardware Manufacturer & Supplier — Kanpur",
  description:
    "Pragati Enterprises is a Kanpur-based manufacturer, trader and supplier of ceiling fan boxes, concealed boxes, modular electrical boxes, junction boxes, PVC fittings and packaging tapes under the leadership of Mr. Siddhartha Jain.",
  path: "/about-us/",
  ogImage: "/assets/og/about-og-v36.jpg",
});

const WHY_CHOOSE_POINTS = [
  "Diverse electrical hardware product range",
  "Quality-focused manufacturing",
  "Bulk order capabilities",
  "Flexible payment options",
  "Customer-oriented service",
  "Efficient product distribution",
  "Competitive quotations",
  "Focus on timely delivery",
] as const;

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

      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-gradient-to-br from-[#F4F6F9] via-white to-[#EEF3FB] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "About Us" }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1456D8]">
              About Pragati Enterprises
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#10233F]">
              Kanpur Manufacturer &amp;{" "}
              <span className="text-[#1456D8]">Electrical Hardware Supplier</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600">
              Pragati Enterprises is a Kanpur-based manufacturer, trader and supplier of electrical fittings, industrial hardware and verified packaging products under the leadership of Mr. {SITE_CONFIG.contact.contactPerson}.
            </p>
          </div>
        </div>
      </section>

      {/* Core Business Overview & Why Choose Us */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-4">
                <h2 className="text-2xl font-extrabold text-[#10233F]">
                  Focused on Electrical Enclosures &amp; Industrial Hardware
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                  Under the leadership of <strong className="text-[#10233F]">Mr. {SITE_CONFIG.contact.contactPerson}</strong>, Pragati Enterprises offers a diversified product range comprising ceiling fan boxes, concealed boxes (Cunsheild boxes), GI/MS modular electrical switch boxes, junction boxes, ceiling hooks, PVC fittings, conduit pipe bends, wrapping film rolls, and BOPP packing tapes.
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                  With a focus on product quality, reliable supply and practical customer requirements, Pragati Enterprises serves electrical hardware wholesalers, contractors, and industrial buyers across Kanpur and Uttar Pradesh through its expanding product portfolio.
                </p>
              </div>

              {/* Verified 8 Why Choose Us Capabilities */}
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
                <h3 className="text-lg font-bold text-[#10233F]">
                  Why Choose Pragati Enterprises?
                </h3>
                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
                  {WHY_CHOOSE_POINTS.map((point) => (
                    <li key={point} className="flex items-center gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#1456D8]"
                        aria-hidden="true"
                      />
                      <span className="font-medium text-[#152238]">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-200 bg-[#F4F6F9] p-4">
                  <Boxes className="h-5 w-5 text-[#1456D8]" aria-hidden="true" />
                  <h3 className="mt-2 text-sm font-bold text-[#10233F]">
                    {CATEGORIES.length} Active Categories
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Structured across ceiling fan boxes, concealed boxes, GI junction boxes, modular boxes, PVC fittings, conduit bends, surface boxes, and packaging products.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-[#F4F6F9] p-4">
                  <Package className="h-5 w-5 text-[#C79532]" aria-hidden="true" />
                  <h3 className="mt-2 text-sm font-bold text-[#10233F]">
                    {PRODUCTS.length} Reconciled Catalogue Items
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Matched against client photos and verified directory profiles so buyers can inspect construction details prior to ordering.
                  </p>
                </div>
              </div>
            </div>

            {/* Verified Business Profile Card with Restored Original Logo */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-[#10233F] p-6 sm:p-7 text-white space-y-5">
                <div className="flex flex-col gap-4 border-b border-slate-700/80 pb-5">
                  <div>
                    <BrandLogo darkSurface />
                  </div>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#E5B85C]">
                    <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Verified Business Identity
                  </div>
                </div>

                <dl className="space-y-3.5 text-sm">
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-400">
                      Company Name
                    </dt>
                    <dd className="font-semibold text-white">Pragati Enterprises</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-400">
                      Proprietor / Contact Person
                    </dt>
                    <dd className="font-semibold text-white">
                      {SITE_CONFIG.contact.contactPerson}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-400">
                      Business Activity
                    </dt>
                    <dd className="text-slate-200">
                      Manufacturer, Trader &amp; Supplier of Electrical Hardware &amp; Packaging Products
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-400">
                      GSTIN (Directory Verified — Official Certificate Pending)
                    </dt>
                    <dd className="font-mono font-semibold text-[#E5B85C]">
                      {SITE_CONFIG.contact.gstin}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-400">
                      Phone &amp; WhatsApp
                    </dt>
                    <dd>
                      <a
                        href={CLIENT_CONTACT.phoneHref}
                        className="font-semibold text-[#E5B85C] hover:underline"
                      >
                        {CLIENT_CONTACT.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-400">
                      Email Address
                    </dt>
                    <dd>
                      <a
                        href={CLIENT_CONTACT.emailHref}
                        className="font-semibold text-white hover:underline break-all"
                      >
                        {CLIENT_CONTACT.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-400">
                      Primary Client Address
                    </dt>
                    <dd className="text-slate-200 leading-relaxed flex items-start gap-2 mt-0.5">
                      <MapPin className="h-4 w-4 text-[#E5B85C] shrink-0 mt-0.5" />
                      <span>{SITE_CONFIG.contact.address.full}</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-400">
                      Alternate Directory Address (TradeIndia / ExportersIndia)
                    </dt>
                    <dd className="text-slate-300 text-xs leading-relaxed mt-0.5">
                      {SITE_CONFIG.contact.directoryAddress.full}
                    </dd>
                  </div>
                </dl>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <a
                    href={CLIENT_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#15803D]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Us
                  </a>
                  <a
                    href={CLIENT_CONTACT.phoneHref}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-bold text-[#10233F] hover:bg-slate-100"
                  >
                    <Phone className="h-4 w-4" />
                    Call Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supplied Categories Strip */}
      <section className="border-t border-slate-200 bg-[#F4F6F9] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#1456D8]">
                Supply Scope
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold text-[#10233F]">
                Categories Available at Pragati Enterprises
              </h2>
            </div>
            <Link
              href="/products/"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1456D8] hover:text-[#10233F]"
            >
              Explore Product Catalogue
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/products/?category=${cat.slug}`}
                className="rounded-xl border border-slate-200 bg-white p-5 hover:border-[#1456D8] transition-colors flex flex-col justify-between"
              >
                <div>
                  <CheckCircle2 className="h-5 w-5 text-[#1456D8]" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-bold text-[#10233F]">
                    {cat.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {cat.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#1456D8]">
                  View Category →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
