import Link from "next/link";
import { ArrowLeft, ArrowRight, Boxes } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-[#F4F6F9] py-20 sm:py-28">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10233F] text-[#E5B85C]">
          <Boxes className="h-7 w-7" />
        </div>
        <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-[#1456D8]">
          Error 404
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#10233F]">
          Page Not Found
        </h1>
        <p className="mt-3 text-base text-slate-600">
          The page or product link you requested is unavailable. Browse our electrical hardware catalogue or return to the Pragati Enterprises homepage.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#10233F] px-5 py-3 text-sm font-bold text-white hover:bg-[#172E52]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            href="/products/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#1456D8] px-5 py-3 text-sm font-bold text-white hover:bg-[#0F46B5]"
          >
            Browse Products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
