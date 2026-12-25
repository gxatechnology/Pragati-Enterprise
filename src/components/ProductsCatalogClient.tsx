"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { ProductCategory } from "@/data/categories";
import type { ProductItem } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

interface ProductsCatalogClientProps {
  categories: ProductCategory[];
  products: ProductItem[];
}

export function ProductsCatalogClient({
  categories,
  products,
}: ProductsCatalogClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawCategory = searchParams.get("category") || "all";
  const selectedCategory =
    rawCategory === "bopp-packaging-tape" ? "industrial-packaging" : rawCategory;
  const initialQuery = searchParams.get("q") || "";

  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);

  function updateCategory(slug: string) {
    const params = new URLSearchParams();
    if (slug !== "all") params.set("category", slug);
    if (searchQuery.trim()) params.set("q", searchQuery.trim());
    const qs = params.toString();
    router.replace(qs ? `/products/?${qs}` : "/products/", { scroll: false });
  }

  function clearAllFilters() {
    setSearchQuery("");
    router.replace("/products/", { scroll: false });
  }

  const activeCategoryObj = useMemo(
    () => categories.find((cat) => cat.slug === selectedCategory) || null,
    [categories, selectedCategory]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      const catMatch =
        selectedCategory === "all" || product.categorySlug === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const searchable = [
        product.name,
        product.originalMarketplaceName,
        ...product.aliases,
        product.categoryName,
        product.shortDescription,
        product.material || "",
        product.shape,
        product.finish || "",
        ...(product.variants || []),
      ]
        .join(" ")
        .toLowerCase();
      return searchable.includes(q);
    });
  }, [products, selectedCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const product of products) {
      counts[product.categorySlug] = (counts[product.categorySlug] || 0) + 1;
    }
    return counts;
  }, [products]);

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="rounded-2xl border border-slate-200 bg-[#F4F6F9] p-4 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="relative flex-1 max-w-xl">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search fan boxes, katora, cunsheild, modular, PVC, BOPP tape..."
              aria-label="Search electrical products and aliases"
              className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-9 py-2.5 text-sm text-[#152238] placeholder:text-slate-400 focus:border-[#1456D8] focus:outline-none focus:ring-2 focus:ring-[#1456D8]/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-[#10233F]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 text-sm">
            <span className="inline-flex items-center gap-1.5 text-slate-600 font-medium">
              <SlidersHorizontal className="h-4 w-4 text-[#1456D8]" aria-hidden="true" />
              Showing <strong className="text-[#10233F]">{filteredProducts.length}</strong> of{" "}
              <strong className="text-[#10233F]">{products.length}</strong> products
            </span>

            {(selectedCategory !== "all" || searchQuery.trim().length > 0) && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#10233F] hover:bg-slate-50"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div
          className="mt-4 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter products by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => updateCategory("all")}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              selectedCategory === "all"
                ? "bg-[#10233F] text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:border-[#1456D8] hover:text-[#10233F]"
            }`}
          >
            All Categories ({products.length})
          </button>

          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.slug;
            const count = categoryCounts[cat.slug] || 0;
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => updateCategory(cat.slug)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isSelected
                    ? "bg-[#10233F] text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-[#1456D8] hover:text-[#10233F]"
                }`}
              >
                {cat.name} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Description Strip */}
      {activeCategoryObj && (
        <div className="rounded-xl border border-[#1456D8]/20 bg-[#1456D8]/[0.04] px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-[#10233F]">
              {activeCategoryObj.name}
            </h2>
            <p className="mt-0.5 text-sm text-slate-700">
              {activeCategoryObj.description}
            </p>
          </div>
          <button
            type="button"
            onClick={() => updateCategory("all")}
            className="shrink-0 text-xs font-bold text-[#1456D8] hover:text-[#10233F] self-start sm:self-center"
          >
            Show All Categories →
          </button>
        </div>
      )}

      {/* Product Grid or Helpful Empty State */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-lg font-bold text-[#10233F]">
            No matching products found
          </p>
          <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
            Try clearing the active filters or searching by trade names (such as Katora, Cunsheild, Fan Box, Modular Box, PVC, Pipe Bend, or BOPP Tape).
          </p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="mt-5 inline-flex items-center rounded-lg bg-[#10233F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#172E52]"
          >
            Reset Catalog Filters
          </button>
        </div>
      )}
    </div>
  );
}
