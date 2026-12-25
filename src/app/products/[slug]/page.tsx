import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Layers,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LazyEnquiryForm } from "@/components/LazyEnquiryForm";
import { ProductCard } from "@/components/ProductCard";
import { ProductGallery } from "@/components/ProductGallery";
import { CLIENT_CONTACT } from "@/data/nav";
import {
  PRODUCTS,
  getProductBySlug,
  getProductWhatsAppUrl,
  getRelatedProducts,
  getVideosForProduct,
} from "@/data/products";
import { SITE_CONFIG } from "@/data/site";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildProductJsonLd,
} from "@/lib/seo";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return buildPageMetadata({
      title: "Product Not Found | Pragati Enterprises",
      description: "Requested product page was not found.",
      path: "/products/",
    });
  }

  return buildPageMetadata({
    title: product.seoTitle,
    description: product.seoDescription,
    path: `/products/${product.slug}/`,
    ogImage: `/assets/og/products/${product.slug}-v36.jpg`,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product.relatedProductIds);
  const videos = getVideosForProduct(product.videoIds);
  const productPath = `/products/${product.slug}/`;
  const whatsappHref = getProductWhatsAppUrl(product, SITE_CONFIG.url);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products/" },
    {
      name: product.categoryName,
      path: `/products/?category=${product.categorySlug}`,
    },
    { name: product.name, path: productPath },
  ]);

  const productJsonLd = buildProductJsonLd({
    name: product.name,
    description: product.seoDescription,
    path: productPath,
    image: product.mainImage,
    categoryName: product.categoryName,
  });

  const customerBadge =
    product.verificationStatus === "CONFIRMED MATCH"
      ? "Verified Catalogue Product"
      : "Direct Trade Supply";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      {/* Breadcrumb Strip */}
      <section className="border-b border-slate-200 bg-[#F4F6F9] pt-6 pb-2">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Products", href: "/products/" },
              {
                label: product.categoryName,
                href: `/products/?category=${product.categorySlug}`,
              },
              { label: product.name },
            ]}
          />
        </div>
      </section>

      {/* Main Product Section */}
      <section className="bg-white py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Interactive Gallery & Optional Product Video */}
            <div className="lg:col-span-6">
              <ProductGallery
                productName={product.name}
                gallery={product.gallery}
                videos={videos}
              />
            </div>

            {/* Right: Product Specifications & Direct Enquiry CTAs */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={`/products/?category=${product.categorySlug}`}
                    className="inline-flex items-center rounded-md bg-[#1456D8]/10 px-3 py-1 text-xs font-bold text-[#1456D8] hover:bg-[#1456D8]/15"
                  >
                    {product.categoryName}
                  </Link>
                  <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-[#F4F6F9] px-2.5 py-1 text-xs font-semibold text-slate-700">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#1456D8]" aria-hidden="true" />
                    {customerBadge}
                  </span>
                </div>

                <h1 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#10233F]">
                  {product.name}
                </h1>
                <p className="mt-3 text-base leading-relaxed text-slate-700">
                  {product.shortDescription}
                </p>
              </div>

              {/* Request a Quote Pricing Banner */}
              <div className="rounded-xl border border-[#C79532]/35 bg-[#C79532]/[0.07] p-4">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#8F6516]">
                  Request a Quote — Wholesale &amp; Bulk Supply
                </p>
                <p className="mt-1 text-sm font-semibold text-[#10233F]">
                  Available specifications, size/weight options, minimum order quantities, and current rates are shared directly upon enquiry.
                </p>
              </div>

              {/* Verified Visual Attributes (No Unverified Thickness/Weight Claims) */}
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3 text-sm">
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wide text-slate-500">
                      Shape
                    </dt>
                    <dd className="font-semibold text-[#10233F]">{product.shape}</dd>
                  </div>
                  {product.finish && (
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        Finish
                      </dt>
                      <dd className="font-semibold text-[#10233F]">{product.finish}</dd>
                    </div>
                  )}
                  {product.material && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        Material
                      </dt>
                      <dd className="font-semibold text-[#10233F]">{product.material}</dd>
                    </div>
                  )}
                </dl>

                {product.aliases.length > 0 && (
                  <div className="pt-2 border-t border-slate-200/80">
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-500 flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5 text-[#1456D8]" aria-hidden="true" />
                      Common Trade &amp; Catalogue Names
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {product.aliases.map((alias) => (
                        <span
                          key={alias}
                          className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-[#10233F]"
                        >
                          {alias}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Primary Conversion CTAs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#15803D] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Enquiry (Get Price)
                </a>
                <a
                  href={CLIENT_CONTACT.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10233F] px-5 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#172E52] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  Call {CLIENT_CONTACT.phoneDisplay}
                </a>
              </div>

              <div>
                <a
                  href="#bulk-enquiry"
                  className="inline-flex w-full items-center justify-center rounded-xl border border-[#1456D8] bg-[#1456D8]/[0.05] px-5 py-3 text-sm font-bold text-[#1456D8] hover:bg-[#1456D8] hover:text-white transition-colors"
                >
                  Request a Quote / Bulk Order Form ↓
                </a>
              </div>

              {/* Key Visual & Functional Features */}
              <div>
                <h2 className="text-base font-bold text-[#10233F]">
                  Key Product Features
                </h2>
                <ul className="mt-2.5 space-y-2">
                  {product.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1456D8] mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Typical Applications */}
              <div>
                <h2 className="text-base font-bold text-[#10233F]">
                  Applications
                </h2>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.applications.map((app) => (
                    <span
                      key={app}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              {/* Kanpur Location Note */}
              <div className="rounded-xl border border-slate-200 bg-[#F4F6F9] px-4 py-3 text-xs text-slate-600 flex items-start gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#C79532] mt-0.5" />
                <span>
                  Manufacturer &amp; Supplier: <strong className="text-[#10233F]">Pragati Enterprises</strong> ({SITE_CONFIG.contact.contactPerson}) — {SITE_CONFIG.contact.address.full}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Description Section */}
      <section className="border-t border-slate-200 bg-[#F4F6F9] py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#10233F]">
              Product Overview — {product.name}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700 max-w-4xl">
              {product.detailedDescription}
            </p>
            <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-slate-500">
                Available sizes, weights, and bulk order quotations are confirmed directly with Siddhartha Jain on {CLIENT_CONTACT.phoneDisplay}.
              </p>
              <Link
                href="/products/"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1456D8] hover:text-[#10233F]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Full Catalogue
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-slate-200 bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1456D8]">
                  Related Products
                </p>
                <h2 className="mt-1 text-2xl font-bold text-[#10233F]">
                  More Products You May Require
                </h2>
              </div>
              <Link
                href="/products/"
                className="text-sm font-semibold text-[#1456D8] hover:text-[#10233F]"
              >
                View All Products →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.slice(0, 4).map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Prefilled Bulk Order Enquiry Form */}
      <section
        id="bulk-enquiry"
        className="border-t border-slate-200 bg-[#F4F6F9] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1456D8]">
              Request a Quote
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold text-[#10233F]">
              Enquire for {product.name}
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Share your required quantity and city to receive rate confirmation and dispatch details from Pragati Enterprises, Kanpur.
            </p>
            <div className="mt-6">
              <LazyEnquiryForm
                defaultCategory={product.categoryName}
                defaultProduct={product.name}
                compact
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
