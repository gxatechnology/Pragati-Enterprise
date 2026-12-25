import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
  },
  async headers() {
    const isPreviewNonIndexable =
      process.env.NEXT_PUBLIC_ALLOW_INDEXING === "false" ||
      process.env.VERCEL_ENV === "preview" ||
      (process.env.VERCEL === "1" && process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "true");

    const baseHeaders = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=()",
      },
    ];

    if (isPreviewNonIndexable) {
      baseHeaders.push({ key: "X-Robots-Tag", value: "noindex, nofollow" });
    }

    return [
      {
        source: "/(.*)",
        headers: baseHeaders,
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/products/bopp-packaging-tape/",
        destination: "/products/brown-packing-tape/",
        permanent: true,
      },
      {
        source: "/products/golden-octagonal-fan-box/",
        destination: "/products/octagonal-ceiling-fan-box/",
        permanent: true,
      },
      {
        source: "/products/golden-fan-box-support-rod/",
        destination: "/products/heavy-duty-fan-box-support-rod/",
        permanent: true,
      },
      {
        source: "/products/black-metal-fan-box/",
        destination: "/products/pvc-fan-box/",
        permanent: true,
      },
      {
        source: "/products/golden-ceiling-fan-box/",
        destination: "/products/concealed-ceiling-fan-box/",
        permanent: true,
      },
      {
        source: "/products/round-golden-ceiling-fan-box/",
        destination: "/products/mild-steel-katora-fan-box/",
        permanent: true,
      },
      {
        source: "/products/black-octagonal-fan-box/",
        destination: "/products/powder-coated-fan-box/",
        permanent: true,
      },
      {
        source: "/products/silver-metal-junction-boxes/",
        destination: "/products/gi-junction-box/",
        permanent: true,
      },
      {
        source: "/products/golden-round-concealed-box/",
        destination: "/products/zinc-concealed-box/",
        permanent: true,
      },
      {
        source: "/products/golden-concealed-boxes-bulk/",
        destination: "/products/zinc-concealed-box/",
        permanent: true,
      },
      {
        source: "/products/metal-modular-switch-box/",
        destination: "/products/ms-modular-electrical-box/",
        permanent: true,
      },
      {
        source: "/products/white-pvc-junction-boxes/",
        destination: "/products/pvc-concealed-box/",
        permanent: true,
      },
      {
        source: "/products/silver-metal-conduit-box/",
        destination: "/products/metal-conduit-junction-ring/",
        permanent: true,
      },
      {
        source: "/products/multicolor-pvc-junction-boxes/",
        destination: "/products/pvc-ceiling-junction-boxes/",
        permanent: true,
      },
      {
        source: "/products/white-round-junction-box-covers/",
        destination: "/products/white-pvc-surface-junction-boxes/",
        permanent: true,
      },
      {
        source: "/products/black-round-electrical-cover/",
        destination: "/products/black-pvc-junction-box/",
        permanent: true,
      },
      {
        source: "/products/golden-metal-junction-box/",
        destination: "/products/metal-concealed-box/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
