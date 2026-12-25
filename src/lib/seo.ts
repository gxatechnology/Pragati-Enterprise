import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

export function isIndexingAllowed(): boolean {
  const allowEnv = process.env.NEXT_PUBLIC_ALLOW_INDEXING;
  const vercelEnv = process.env.VERCEL_ENV;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "";

  if (allowEnv === "false") return false;
  if (vercelEnv === "preview") return false;
  if (process.env.VERCEL === "1" && allowEnv !== "true") return false;

  // Require explicit opt-in and non-localhost verified URL before enabling search indexing
  return allowEnv === "true" && Boolean(siteUrl) && !siteUrl.includes("localhost");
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
  ogImage = SITE_CONFIG.ogImage,
}: {
  title: string;
  description: string;
  path: string;
  ogImage?: string | null;
}): Metadata {
  const canonical = getCanonicalUrl(path);
  const indexable = isIndexingAllowed();
  const resolvedOg = ogImage || SITE_CONFIG.ogImage;
  const absoluteOgUrl = `${SITE_CONFIG.url}${resolvedOg}`;
  const secureOgUrl = absoluteOgUrl.replace(/^http:\/\//i, "https://");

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
          url: absoluteOgUrl,
          secureUrl: secureOgUrl,
          width: 1200,
          height: 630,
          type: resolvedOg.endsWith(".png") ? "image/png" : "image/jpeg",
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        {
          url: absoluteOgUrl,
          alt: title,
        },
      ],
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HardwareStore",
    name: SITE_CONFIG.name,
    legalName: SITE_CONFIG.name,
    url: `${SITE_CONFIG.url}/`,
    logo: `${SITE_CONFIG.url}${SITE_CONFIG.logoPngPath}`,
    image: `${SITE_CONFIG.url}${SITE_CONFIG.ogImage}`,
    description: SITE_CONFIG.description,
    telephone: `+91-${SITE_CONFIG.contact.phoneRaw}`,
    email: SITE_CONFIG.contact.email,
    hasMap: SITE_CONFIG.contact.googleMapsUrl,
    taxID: SITE_CONFIG.contact.gstin,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Sales & Bulk Enquiries",
      name: SITE_CONFIG.contact.contactPerson,
      telephone: `+91-${SITE_CONFIG.contact.phoneRaw}`,
      email: SITE_CONFIG.contact.email,
      areaServed: "IN",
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
      "@type": "State",
      name: "Uttar Pradesh",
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

export function buildProductJsonLd(product: {
  name: string;
  description: string;
  path: string;
  image: string | null;
  categoryName: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    category: product.categoryName,
    url: getCanonicalUrl(product.path),
    image: product.image ? `${SITE_CONFIG.url}${product.image}` : `${SITE_CONFIG.url}${SITE_CONFIG.ogImage}`,
    brand: {
      "@type": "Brand",
      name: SITE_CONFIG.name,
    },
  };
}
