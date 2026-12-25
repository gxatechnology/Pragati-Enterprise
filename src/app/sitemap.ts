import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
import { getCanonicalUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const corePages = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/products/", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/gallery/", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/about-us/", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/contact-us/", priority: 0.85, changeFrequency: "monthly" as const },
  ];

  const productPages = PRODUCTS.map((product) => ({
    path: `/products/${product.slug}/`,
    priority: 0.9,
    changeFrequency: "weekly" as const,
  }));

  return [...corePages, ...productPages].map((item) => ({
    url: getCanonicalUrl(item.path),
    lastModified,
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));
}
