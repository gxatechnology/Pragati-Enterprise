import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";

export function BrandLogo({ darkSurface = false }: { darkSurface?: boolean }) {
  return (
    <span
      className={`inline-flex items-center select-none ${
        darkSurface
          ? "rounded-lg bg-white px-2.5 py-1.5 shadow-xs"
          : ""
      }`}
    >
      <Image
        src={SITE_CONFIG.logoPath}
        alt="Pragati Enterprises"
        width={486}
        height={200}
        priority
        className="h-10 sm:h-12 w-auto object-contain"
      />
    </span>
  );
}
