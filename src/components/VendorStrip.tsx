import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";

export function VendorStrip() {
  return (
    <section
      aria-label="Hardware and technology vendors"
      className="border-y border-slate-200 bg-white py-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-center lg:text-left shrink-0">
            <p className="text-sm font-semibold text-slate-900">
              Trusted Hardware &amp; Network Vendors
            </p>
            <p className="text-xs text-slate-600 mt-0.5">
              {SITE_CONFIG.vendors.join(" • ")}
            </p>
          </div>
          <div className="w-full max-w-3xl rounded-md border border-slate-100 bg-white p-2 flex items-center justify-center">
            <Image
              src="/assets/company/vendor-partners-strip.webp"
              alt="All products are sourced from reliable vendors: CP PLUS, D-Link, EnGenius, eSSL, Cisco, and Alcatel-Lucent"
              width={945}
              height={98}
              className="h-auto w-full max-w-[780px] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
