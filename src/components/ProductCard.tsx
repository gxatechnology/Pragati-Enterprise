import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera, MessageCircle } from "lucide-react";
import { getProductWhatsAppUrl, type ProductItem } from "@/data/products";
import { SITE_CONFIG } from "@/data/site";

export function ProductCard({ product }: { product: ProductItem }) {
  const whatsappUrl = getProductWhatsAppUrl(product, SITE_CONFIG.url);

  return (
    <article className="group card-3d flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
      <Link
        href={`/products/${product.slug}/`}
        className="relative aspect-square w-full overflow-hidden border-b border-slate-100 bg-[#F8FAFC] p-4 flex items-center justify-center"
        aria-label={`View ${product.name}`}
      >
        {product.mainImage ? (
          <Image
            src={product.mainImage}
            alt={product.mainImageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-center px-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500">
              <Camera className="h-5 w-5" />
            </div>
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.1em] text-[#10233F]">
              Product Photo Pending
            </p>
            <p className="mt-1 text-xs text-slate-500 max-w-[200px]">
              Verified supplier listing — photograph awaited from owner
            </p>
          </div>
        )}

        <span className="absolute top-3 left-3 rounded-md border border-slate-200 bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#10233F] shadow-xs">
          {product.categoryName}
        </span>

        {product.gallery.length > 1 && (
          <span className="absolute bottom-2.5 right-2.5 rounded bg-[#10233F]/85 px-2 py-0.5 text-[10px] font-semibold text-white">
            {product.gallery.length} Views
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex-1">
          <h3 className="text-base font-bold leading-snug text-[#10233F] group-hover:text-[#1456D8] transition-colors">
            <Link href={`/products/${product.slug}/`}>{product.name}</Link>
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
          <Link
            href={`/products/${product.slug}/`}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#1456D8] hover:text-[#10233F] transition-colors"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#16A34A] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#15803D]"
            aria-label={`Get best price for ${product.name} on WhatsApp`}
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Get Best Price
          </a>
        </div>
      </div>
    </article>
  );
}
