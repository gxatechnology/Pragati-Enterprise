import { Suspense } from "react";
import type { Metadata } from "next";
import { MessageCircle, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductsCatalogClient } from "@/components/ProductsCatalogClient";
import { CATEGORIES } from "@/data/categories";
import { CLIENT_CONTACT } from "@/data/nav";
import { PRODUCTS } from "@/data/products";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Electrical & Industrial Packaging Catalogue | Pragati Enterprises Kanpur",
  description:
    "Browse ceiling fan boxes, metal concealed boxes, junction boxes, modular switch boxes, PVC electrical boxes, conduit bends, box covers, wrapping film rolls, and packing tapes from Pragati Enterprises in Kanpur.",
  path: "/products/",
  ogImage: "/assets/og/catalogue-og-v36.jpg",
});

export default function ProductsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Page Header */}
      <section className="border-b border-slate-200 bg-gradient-to-br from-[#F4F6F9] via-white to-[#EEF3FB] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Products" }]} />
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1456D8]">
                Product Catalogue • Kanpur
              </p>
              <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#10233F]">
                Electrical Hardware &amp;{" "}
                <span className="text-[#1456D8]">Fitting Products</span>
              </h1>
              <p className="mt-3 text-base sm:text-lg leading-relaxed text-slate-600">
                Complete wholesale and bulk trade catalogue across {CATEGORIES.length} product categories supplied from Ispat Nagar, Kanpur — inspect verified product photos and send direct WhatsApp or bulk order enquiries.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={CLIENT_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#15803D] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp for Rates
              </a>
              <a
                href={CLIENT_CONTACT.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#10233F] hover:bg-slate-50 transition-colors"
              >
                <Phone className="h-4 w-4 text-[#1456D8]" />
                {CLIENT_CONTACT.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Filter & Grid */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="rounded-2xl border border-slate-200 bg-[#F4F6F9] p-8 text-center text-sm text-slate-600">
                Loading product catalogue...
              </div>
            }
          >
            <ProductsCatalogClient categories={CATEGORIES} products={PRODUCTS} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
