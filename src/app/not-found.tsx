import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export default function NotFound() {
  return (
    <section className="py-24 bg-[#F6F8FB]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#3D286B]">
          404 — Page Not Found
        </p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900">
          The page you requested could not be found
        </h1>
        <p className="mt-4 text-slate-600 leading-relaxed">
          The URL may have moved or is no longer available. Explore our technology solutions or
          contact Pragati Enterprise directly for assistance.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-[#1D4ED8] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1E40AF] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return to Homepage
          </Link>
          <Link
            href="/services/"
            className="inline-flex items-center rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
          >
            View All Services
          </Link>
          <a
            href={SITE_CONFIG.contact.phoneHref}
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors tabular-nums"
          >
            <Phone className="h-4 w-4 text-[#3D286B]" aria-hidden="true" />
            {SITE_CONFIG.contact.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
