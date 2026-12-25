"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { CLIENT_CONTACT, NAV_CATEGORIES } from "@/data/nav";

export function Header() {
  const pathname = usePathname();
  const [megaHover, setMegaHover] = useState(false);
  const [megaPinnedPath, setMegaPinnedPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [mobileCatsOpen, setMobileCatsOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);

  const megaPinned = megaPinnedPath === pathname;
  const megaOpen = megaHover || megaPinned;
  const mobileOpen = mobileOpenPath === pathname;

  const setMobileOpen = (val: boolean | ((prev: boolean) => boolean)) => {
    setMobileOpenPath((prev) => {
      const curr = prev === pathname;
      const next = typeof val === "function" ? val(curr) : val;
      return next ? pathname : null;
    });
  };

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMegaHover(false);
        setMegaPinnedPath(null);
        setMobileOpenPath(null);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaHover(false);
        setMegaPinnedPath(null);
      }
    }
    window.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const isProductsActive = pathname?.startsWith("/products");

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      {/* Top Industrial Utility Bar */}
      <div className="hidden md:block border-b border-slate-200/80 bg-[#F4F6F9] text-xs text-slate-600">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-2">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-[#C79532]" aria-hidden="true" />
            <span>{CLIENT_CONTACT.shortAddress}</span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={CLIENT_CONTACT.emailHref}
              className="inline-flex items-center gap-1.5 hover:text-[#1456D8] transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-[#10233F]" aria-hidden="true" />
              <span>{CLIENT_CONTACT.email}</span>
            </a>
            <a
              href={CLIENT_CONTACT.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[#10233F] hover:text-[#1456D8] transition-colors tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 text-[#1456D8]" aria-hidden="true" />
              <span>{CLIENT_CONTACT.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16 md:h-[72px]">
        <Link href="/" className="shrink-0" aria-label="Pragati Enterprises Home">
          <BrandLogo />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          <Link
            href="/"
            className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors ${
              pathname === "/"
                ? "text-[#1456D8] bg-[#F4F6F9]"
                : "text-[#152238] hover:text-[#1456D8] hover:bg-[#F4F6F9]"
            }`}
          >
            Home
          </Link>
          <Link
            href="/about-us/"
            className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors ${
              pathname === "/about-us/"
                ? "text-[#1456D8] bg-[#F4F6F9]"
                : "text-[#152238] hover:text-[#1456D8] hover:bg-[#F4F6F9]"
            }`}
          >
            About Us
          </Link>

          {/* Products Mega Menu */}
          <div
            ref={megaRef}
            className="relative"
            onMouseEnter={() => setMegaHover(true)}
            onMouseLeave={() => setMegaHover(false)}
          >
            <button
              type="button"
              onClick={() => {
                if (megaPinned) {
                  setMegaPinnedPath(null);
                  setMegaHover(false);
                } else {
                  setMegaPinnedPath(pathname);
                }
              }}
              aria-expanded={megaOpen}
              aria-controls="products-mega-menu"
              className={`inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                isProductsActive || megaOpen
                  ? "text-[#1456D8] bg-[#F4F6F9]"
                  : "text-[#152238] hover:text-[#1456D8] hover:bg-[#F4F6F9]"
              }`}
            >
              <span>Products</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${megaOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>

            {megaOpen && (
              <div
                id="products-mega-menu"
                className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[740px] max-w-[92vw]"
              >
                <div className="rounded-xl border border-slate-200 bg-white shadow-xl p-6">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                    <div>
                      <p className="text-sm font-bold text-[#10233F]">
                        Electrical Hardware &amp; Fitting Catalogue
                      </p>
                      <p className="text-xs text-slate-600">
                        Browse all 8 product categories supplied by Pragati Enterprises, Kanpur
                      </p>
                    </div>
                    <Link
                      href="/products/"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1456D8] hover:underline"
                    >
                      All Products
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {NAV_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={cat.href}
                        className="group rounded-lg border border-transparent p-2.5 hover:border-slate-200 hover:bg-[#F4F6F9] transition-colors"
                      >
                        <span className="block text-sm font-semibold text-[#10233F] group-hover:text-[#1456D8]">
                          {cat.name}
                        </span>
                        <span className="block text-xs text-slate-600 line-clamp-1 mt-0.5">
                          {cat.description}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/gallery/"
            className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors ${
              pathname === "/gallery/"
                ? "text-[#1456D8] bg-[#F4F6F9]"
                : "text-[#152238] hover:text-[#1456D8] hover:bg-[#F4F6F9]"
            }`}
          >
            Gallery
          </Link>
          <Link
            href="/contact-us/"
            className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors ${
              pathname === "/contact-us/"
                ? "text-[#1456D8] bg-[#F4F6F9]"
                : "text-[#152238] hover:text-[#1456D8] hover:bg-[#F4F6F9]"
            }`}
          >
            Contact Us
          </Link>
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/contact-us/#enquiry-form"
            className="btn-industrial-primary inline-flex items-center gap-1.5 rounded-md px-4 py-2.5 text-sm font-semibold text-white"
          >
            Get Best Price
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 text-[#10233F] hover:bg-[#F4F6F9]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-slate-200 bg-white px-4 py-5 space-y-2 max-h-[80vh] overflow-y-auto"
        >
          <Link
            href="/"
            className="block rounded-md px-3 py-2.5 text-base font-medium text-[#152238] hover:bg-[#F4F6F9]"
          >
            Home
          </Link>
          <Link
            href="/about-us/"
            className="block rounded-md px-3 py-2.5 text-base font-medium text-[#152238] hover:bg-[#F4F6F9]"
          >
            About Us
          </Link>

          <div>
            <button
              type="button"
              onClick={() => setMobileCatsOpen((prev) => !prev)}
              aria-expanded={mobileCatsOpen}
              className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-base font-medium text-[#152238] hover:bg-[#F4F6F9]"
            >
              <span>Products</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${mobileCatsOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
            {mobileCatsOpen && (
              <div className="mt-1 ml-3 border-l border-slate-200 pl-3 space-y-1">
                <Link
                  href="/products/"
                  className="block rounded-md px-3 py-2 text-sm font-semibold text-[#1456D8] hover:bg-[#F4F6F9]"
                >
                  All Products Catalogue
                </Link>
                {NAV_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={cat.href}
                    className="block rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-[#F4F6F9]"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/gallery/"
            className="block rounded-md px-3 py-2.5 text-base font-medium text-[#152238] hover:bg-[#F4F6F9]"
          >
            Gallery
          </Link>
          <Link
            href="/contact-us/"
            className="block rounded-md px-3 py-2.5 text-base font-medium text-[#152238] hover:bg-[#F4F6F9]"
          >
            Contact Us
          </Link>

          <div className="pt-3 border-t border-slate-200 space-y-2.5">
            <Link
              href="/contact-us/#enquiry-form"
              className="btn-industrial-primary flex w-full items-center justify-center gap-2 rounded-md px-4 py-3 text-sm font-semibold text-white"
            >
              Get Best Price
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <div className="flex flex-col gap-2 pt-2 text-sm text-slate-600">
              <a
                href={CLIENT_CONTACT.phoneHref}
                className="inline-flex items-center gap-2 font-medium text-[#10233F]"
              >
                <Phone className="h-4 w-4 text-[#1456D8]" aria-hidden="true" />
                {CLIENT_CONTACT.phoneDisplay}
              </a>
              <a
                href={CLIENT_CONTACT.emailHref}
                className="inline-flex items-center gap-2"
              >
                <Mail className="h-4 w-4 text-[#10233F]" aria-hidden="true" />
                {CLIENT_CONTACT.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
