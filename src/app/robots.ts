import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";
import { isIndexingAllowed } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const indexable = isIndexingAllowed();

  if (!indexable) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
  };
}
