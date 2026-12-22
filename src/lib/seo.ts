import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

export function isIndexingAllowed(): boolean {
  const allowEnv = process.env.NEXT_PUBLIC_ALLOW_INDEXING;
  const vercelEnv = process.env.VERCEL_ENV;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || SITE_CONFIG.url;

  if (allowEnv === "false") return false;
  if (vercelEnv === "preview") return false;
  if (process.env.VERCEL === "1" && allowEnv !== "true") return false;
  if (allowEnv === "true") return true;

  // Default: allow indexing only when canonical host is pragatient.in and not on preview Vercel
  return siteUrl.includes("pragatient.in");
}

export function getCanonicalUrl(path: string): string {
  const cleanBase = SITE_CONFIG.url.replace(/\/+$/, "");
  if (path === "/" || path === "") return `${cleanBase}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${cleanBase}${normalized.endsWith("/") ? normalized : `${normalized}/`}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogImage = "/assets/banners/surveillance-systems-banner.webp",
}: {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}): Metadata {
  const canonical = getCanonicalUrl(path);
  const indexable = isIndexingAllowed();

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    robots: indexable
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        }
      : {
          index: false,
          follow: false,
        },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonical,
      siteName: SITE_CONFIG.name,
      title,
      description,
      images: [
        {
          url: `${SITE_CONFIG.url}${ogImage}`,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_CONFIG.url}${ogImage}`],
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE_CONFIG.name,
    url: `${SITE_CONFIG.url}/`,
    logo: `${SITE_CONFIG.url}/assets/logo/pragati-enterprise-logo.webp`,
    image: `${SITE_CONFIG.url}/assets/banners/surveillance-systems-banner.webp`,
    description: SITE_CONFIG.description,
    telephone: `+91-${SITE_CONFIG.contact.phoneRaw}`,
    email: SITE_CONFIG.contact.email,
    founder: {
      "@type": "Person",
      name: SITE_CONFIG.founder.name,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: `${SITE_CONFIG.contact.address.line1}, ${SITE_CONFIG.contact.address.line2}`,
      addressLocality: SITE_CONFIG.contact.address.city,
      addressRegion: SITE_CONFIG.contact.address.state,
      postalCode: SITE_CONFIG.contact.address.postalCode,
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "City",
      name: "Mumbai",
    },
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: getCanonicalUrl(item.path),
    })),
  };
}

export function buildServiceJsonLd(service: {
  title: string;
  description: string;
  path: string;
  image: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    url: getCanonicalUrl(service.path),
    image: `${SITE_CONFIG.url}${service.image}`,
    provider: {
      "@type": "LocalBusiness",
      name: SITE_CONFIG.name,
      url: `${SITE_CONFIG.url}/`,
      telephone: `+91-${SITE_CONFIG.contact.phoneRaw}`,
      email: SITE_CONFIG.contact.email,
    },
    areaServed: {
      "@type": "City",
      name: "Mumbai",
    },
  };
}
