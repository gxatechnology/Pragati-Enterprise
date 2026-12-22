import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/services";
import { getCanonicalUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const corePages = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/services/", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/about-us/", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/testimonials/", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact-us/", priority: 0.8, changeFrequency: "monthly" as const },
  ];

  const servicePages = SERVICES.map((svc) => ({
    path: svc.href,
    priority: 0.85,
    changeFrequency: "monthly" as const,
  }));

  return [...corePages, ...servicePages].map((item) => ({
    url: getCanonicalUrl(item.path),
    lastModified,
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));
}
