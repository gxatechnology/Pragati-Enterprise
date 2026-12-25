import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Film, ImageIcon } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductVideoSection } from "@/components/ProductVideoSection";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS, PRODUCT_VIDEOS } from "@/data/products";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Product Video & Photo Gallery | Pragati Enterprises Kanpur",
  description:
    "Watch muted original client product demonstration videos and browse verified product photography of ceiling fan boxes, concealed boxes, junction boxes, modular boxes, PVC fittings, and covers.",
  path: "/gallery/",
  ogImage: "/assets/og/gallery-og-v36.jpg",
});

export default function GalleryPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Gallery", path: "/gallery/" },
  ]);

  const productsWithPhotos = PRODUCTS.filter((p) => p.mainImage !== null);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Header */}
      <section className="border-b border-slate-200 bg-gradient-to-br from-[#F4F6F9] via-white to-[#EEF3FB] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Gallery" }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1456D8]">
              Visual Product Showcase
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#10233F]">
              Product <span className="text-[#1456D8]">Videos &amp; Photo Gallery</span>
            </h1>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-slate-600">
              Original inspection footage (audio-removed) and verified product photographs across all Pragati Enterprises electrical hardware lines in Kanpur.
            </p>
          </div>
        </div>
      </section>

      {/* Product Demo Videos Section */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 mb-6">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#10233F] text-[#E5B85C]">
              <Film className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-2xl font-bold text-[#10233F]">
                Original Client Product Inspection Videos ({PRODUCT_VIDEOS.length})
              </h2>
              <p className="text-sm text-slate-600">
                Muted MP4 product inspection clips demonstrating box shape, knockouts, screw collars, and surface finishes.
              </p>
            </div>
          </div>

          <ProductVideoSection videos={PRODUCT_VIDEOS} />
        </div>
      </section>

      {/* Approved Photo Gallery Grouped by Category */}
      <section className="border-t border-slate-200 bg-[#F4F6F9] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1456D8] text-white">
              <ImageIcon className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-2xl font-bold text-[#10233F]">
                Verified Product Photographs by Category
              </h2>
              <p className="text-sm text-slate-600">
                Select any photograph to open the full multi-angle gallery and bulk enquiry options.
              </p>
            </div>
          </div>

          {CATEGORIES.map((category) => {
            const categoryProducts = productsWithPhotos.filter(
              (p) => p.categorySlug === category.slug
            );
            if (categoryProducts.length === 0) return null;

            return (
              <div
                key={category.slug}
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-slate-100">
                  <div>
                    <h3 className="text-xl font-bold text-[#10233F]">
                      {category.name}
                    </h3>
                    <p className="text-sm text-slate-600">{category.description}</p>
                  </div>
                  <Link
                    href={`/products/?category=${category.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#1456D8] hover:text-[#10233F] shrink-0"
                  >
                    Filter Category
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                  {categoryProducts.map((prod) => (
                    <Link
                      key={prod.id}
                      href={`/products/${prod.slug}/`}
                      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#1456D8] transition-colors"
                    >
                      <div className="relative aspect-square w-full bg-white p-3">
                        {prod.mainImage && (
                          <Image
                            src={prod.mainImage}
                            alt={prod.mainImageAlt}
                            fill
                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                            className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.04]"
                          />
                        )}
                      </div>
                      <div className="p-3 border-t border-slate-100">
                        <p className="text-xs sm:text-sm font-bold text-[#10233F] group-hover:text-[#1456D8] line-clamp-2">
                          {prod.name}
                        </p>
                        <p className="mt-1 text-[11px] text-slate-500">
                          {prod.gallery.length}{" "}
                          {prod.gallery.length === 1 ? "photo" : "photos"}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
