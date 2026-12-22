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
        source: "/inventory-control/",
        destination: "/pos-machine-inventory-software/",
        permanent: true,
      },
      {
        source: "/nas-setup/",
        destination: "/nas-network-attached-storage/",
        permanent: true,
      },
      {
        source: "/cctv/",
        destination: "/cctv-wired-wireless/",
        permanent: true,
      },
      {
        source: "/epabx/",
        destination: "/epabx-intercom-system/",
        permanent: true,
      },
      {
        source: "/wifi-setup/",
        destination: "/wi-fi-set-up/",
        permanent: true,
      },
      {
        source: "/wi-fi-setup/",
        destination: "/wi-fi-set-up/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
