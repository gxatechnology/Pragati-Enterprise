import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { HeroShowcase } from "@/components/HeroShowcase";
import { LazyEnquiryForm } from "@/components/LazyEnquiryForm";
import { ProductCard } from "@/components/ProductCard";
import { ProductCategoryMarquee } from "@/components/ProductCategoryMarquee";
import { ProductVideoSection } from "@/components/ProductVideoSection";
import { Reveal } from "@/components/Reveal";
import { CATEGORIES } from "@/data/categories";
import { CLIENT_CONTACT } from "@/data/nav";
import { PRODUCTS, PRODUCT_VIDEOS } from "@/data/products";
import { SITE_CONFIG } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Pragati Enterprises | Electrical Hardware Manufacturer & Supplier — Kanpur",
  description:
    "Pragati Enterprises in Kanpur manufactures and supplies ceiling fan boxes, metal concealed Cunsheild boxes, GI/MS modular switch boxes, junction boxes, PVC fittings, conduit bends, wrapping film rolls, and BOPP packing tapes.",
  path: "/",
  ogImage: "/assets/og/home-og-v36.jpg",
});

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter(
    (p) => p.featured && p.categorySlug !== "industrial-packaging"
  ).slice(0, 8);
  const packagingProducts = PRODUCTS.filter(
    (p) => p.categorySlug === "industrial-packaging"
  );
  const highlightedVideos = PRODUCT_VIDEOS.slice(0, 3);

  const categoryCounts: Record<string, number> = {};
  for (const prod of PRODUCTS) {
    categoryCounts[prod.categorySlug] =
      (categoryCounts[prod.categorySlug] || 0) + 1;
  }

  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-[#F4F6F9] via-white to-white pt-8 pb-12 sm:pt-12 sm:pb-16">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(#CBD5E1 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C79532]/40 bg-[#C79532]/10 px-3.5 py-1 text-xs font-bold text-[#10233F]">
                <MapPin className="h-3.5 w-3.5 text-[#C79532]" aria-hidden="true" />
                Ispat Nagar, Saraimita, Kanpur — Uttar Pradesh
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-[1.12] tracking-tight text-[#10233F]">
                Electrical Fittings for{" "}
                <span className="text-[#1456D8]">Every Connection.</span>
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-slate-700 max-w-xl">
                <strong className="text-[#10233F]">Pragati Enterprises</strong> is a Kanpur-based manufacturer, trader, and supplier of ceiling fan boxes, metal &amp; PVC concealed boxes, modular electrical boxes, junction boxes, conduit fittings, wrapping film rolls, and BOPP packing tapes.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/products/"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#10233F] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#172E52] transition-colors"
                >
                  Explore Products
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href="#bulk-enquiry"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1456D8] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#0F46B5] transition-colors"
                >
                  Request Bulk Quote
                </a>

                <a
                  href={CLIENT_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#15803D] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </a>
              </div>

              <div className="pt-2 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-slate-200/80 text-xs">
                <div>
                  <p className="font-extrabold text-base text-[#10233F]">
                    {CATEGORIES.length} Categories
                  </p>
                  <p className="text-slate-600">Electrical &amp; Packaging Supply</p>
                </div>
                <div>
                  <p className="font-extrabold text-base text-[#10233F]">
                    {PRODUCTS.length} Products
                  </p>
                  <p className="text-slate-600">Multi-Finish &amp; Bulk Supply</p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="font-extrabold text-base text-[#10233F]">
                    Direct Dispatch
                  </p>
                  <p className="text-slate-600">{CLIENT_CONTACT.phoneDisplay}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroShowcase />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Scrolling Product Category Marquee */}
      <ProductCategoryMarquee />

      {/* 3. Product Categories Overview (All 8 Categories) */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#1456D8]">
                  Product Categories
                </p>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#10233F]">
                  Complete Range of Electrical Fitting Supplies
                </h2>
              </div>
              <Link
                href="/products/"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1456D8] hover:text-[#10233F]"
              >
                Open Full Filterable Catalogue
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CATEGORIES.map((category) => {
              const count = categoryCounts[category.slug] || 0;
              return (
                <Link
                  key={category.id}
                  href={`/products/?category=${category.slug}`}
                  className="group card-3d flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  <div className="relative h-44 w-full border-b border-slate-100 bg-[#F8FAFC] p-4 flex items-center justify-center">
                    {category.featuredImage ? (
                      <Image
                        src={category.featuredImage}
                        alt={category.featuredImageAlt || category.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="text-center px-3">
                        <PackageCheck className="mx-auto h-8 w-8 text-[#C79532]" />
                        <p className="mt-2 text-xs font-bold text-[#10233F]">
                          Packaging Supply
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Photo Pending
                        </p>
                      </div>
                    )}
                    <span className="absolute top-3 right-3 rounded-md bg-[#10233F] px-2 py-0.5 text-[10px] font-bold text-white">
                      {count} {count === 1 ? "Item" : "Items"}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="text-base font-bold text-[#10233F] group-hover:text-[#1456D8] transition-colors">
                      {category.name}
                    </h3>
                    <p className="mt-1.5 flex-1 text-xs sm:text-sm leading-relaxed text-slate-600 line-clamp-2">
                      {category.description}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#1456D8]">
                      Browse Category
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Featured Products Grid */}
      <section className="border-t border-slate-200 bg-[#F4F6F9] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#1456D8]">
                  Popular Stock Items
                </p>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#10233F]">
                  Featured Electrical Hardware Products
                </h2>
              </div>
              <Link
                href="/products/"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#10233F] px-4 py-2 text-xs font-bold text-white hover:bg-[#172E52] transition-colors self-start sm:self-auto"
              >
                View All {PRODUCTS.length} Products
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4B. Industrial Packaging Products Spotlight (3 Product Cards) */}
      <section className="border-t border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#C79532]">
                  Industrial Packaging Products
                </p>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#10233F]">
                  Wrapping Film Rolls &amp; Commercial Packing Tapes
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
                  Catalogue previews for transparent wrapping film rolls, brown packing tape packs, and transparent packing tape. Roll specs, width, length, and core branding are confirmed on direct enquiry.
                </p>
              </div>
              <Link
                href="/products/?category=industrial-packaging"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#1456D8] px-4 py-2 text-xs font-bold text-[#1456D8] hover:bg-[#1456D8] hover:text-white transition-colors self-start sm:self-auto"
              >
                Explore Packaging Category
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {packagingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Original Product Demo Videos */}
      <section className="border-t border-slate-200 bg-[#F4F6F9] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#1456D8]">
                  Product Video Demonstrations
                </p>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#10233F]">
                  Inspect Real Hardware Finishes Before Ordering
                </h2>
              </div>
              <Link
                href="/gallery/"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1456D8] hover:text-[#10233F]"
              >
                View All {PRODUCT_VIDEOS.length} Videos &amp; Photos
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <ProductVideoSection videos={highlightedVideos} compact />
        </div>
      </section>

      {/* 6. Why Order From Pragati Enterprises (Strictly Verified Facts) */}
      <section className="border-t border-slate-200 bg-[#10233F] py-14 sm:py-18 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#E5B85C]">
              Why Pragati Enterprises
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white">
              Reliable Kanpur Supply for Electrical Shops, Builders &amp; Contractors
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="rounded-xl border border-slate-700/80 bg-[#172E52] p-5">
              <Boxes className="h-6 w-6 text-[#E5B85C]" aria-hidden="true" />
              <h3 className="mt-3 text-base font-bold text-white">
                Quality-Focused Manufacturing
              </h3>
              <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                Diverse range covering ceiling fan boxes, concealed Cunsheild boxes, GI/MS modular boxes, PVC fittings, conduit elbows, and packing supplies.
              </p>
            </div>

            <div className="rounded-xl border border-slate-700/80 bg-[#172E52] p-5">
              <ShieldCheck className="h-6 w-6 text-[#E5B85C]" aria-hidden="true" />
              <h3 className="mt-3 text-base font-bold text-white">
                Bulk Order Capabilities
              </h3>
              <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                Trade-ready stock across golden zinc-finish, silver GI, black powder-coated metal, and molded PVC enclosures with competitive quotations.
              </p>
            </div>

            <div className="rounded-xl border border-slate-700/80 bg-[#172E52] p-5">
              <Truck className="h-6 w-6 text-[#E5B85C]" aria-hidden="true" />
              <h3 className="mt-3 text-base font-bold text-white">
                Efficient Distribution &amp; Delivery
              </h3>
              <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                Operating from {SITE_CONFIG.contact.address.line1}, {SITE_CONFIG.contact.address.line2}, {SITE_CONFIG.contact.address.city} with flexible payment options and timely dispatch.
              </p>
            </div>

            <div className="rounded-xl border border-slate-700/80 bg-[#172E52] p-5">
              <CheckCircle2 className="h-6 w-6 text-[#E5B85C]" aria-hidden="true" />
              <h3 className="mt-3 text-base font-bold text-white">
                Customer-Oriented Service
              </h3>
              <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                Direct leadership and single-point coordination with Mr. {SITE_CONFIG.contact.contactPerson} on {SITE_CONFIG.contact.phoneDisplay} via Phone or WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Bulk Order Enquiry & Contact Section */}
      <section
        id="bulk-enquiry"
        className="border-t border-slate-200 bg-[#F4F6F9] py-14 sm:py-18"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#1456D8]">
                Direct Trade Enquiry
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#10233F]">
                Request Latest Prices &amp; Bulk Order Availability
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Planning an order for residential slab work, commercial wiring, or retail hardware restocking? Send your quantity list below or message us directly on WhatsApp.
              </p>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-[#1456D8] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Phone &amp; WhatsApp ({SITE_CONFIG.contact.contactPerson})
                    </p>
                    <a
                      href={CLIENT_CONTACT.phoneHref}
                      className="font-bold text-[#10233F] hover:text-[#1456D8]"
                    >
                      {CLIENT_CONTACT.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 text-[#1456D8] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Email Address
                    </p>
                    <a
                      href={CLIENT_CONTACT.emailHref}
                      className="font-bold text-[#10233F] hover:text-[#1456D8] break-all"
                    >
                      {CLIENT_CONTACT.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#C79532] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Kanpur Business Address
                    </p>
                    <p className="text-slate-700 leading-relaxed">
                      {SITE_CONFIG.contact.address.full}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
                <LazyEnquiryForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
