"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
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
import { CLIENT_CONTACT, NAV_SERVICES } from "@/data/nav";

const SERVICE_GROUPS: {
  label: string;
  slugs: string[];
}[] = [
  {
    label: "Security & Access Control",
    slugs: ["cctv-wired-wireless", "time-attendance"],
  },
  {
    label: "Networking & Storage",
    slugs: ["wi-fi-set-up", "nas-network-attached-storage"],
  },
  {
    label: "Retail, Voice & Office",
    slugs: ["pos-machine-inventory-software", "epabx-intercom-system", "office-peripheral"],
  },
  {
    label: "Smart Living",
    slugs: ["home-automation"],
  },
];

export function Header() {
  const pathname = usePathname();
  const [megaHover, setMegaHover] = useState(false);
  const [megaPinnedPath, setMegaPinnedPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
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

  const isServiceActive = NAV_SERVICES.some((s) => pathname?.startsWith(s.href)) || pathname === "/services/";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      {/* Top enterprise contact bar */}
      <div className="hidden md:block border-b border-slate-100 bg-slate-50 text-xs text-slate-600">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-2">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-[#3D286B]" aria-hidden="true" />
            <span>Goregaon West, Mumbai – 400062</span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={CLIENT_CONTACT.emailHref}
              className="inline-flex items-center gap-1.5 hover:text-[#1D4ED8] transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-[#3D286B]" aria-hidden="true" />
              <span>{CLIENT_CONTACT.email}</span>
            </a>
            <a
              href={CLIENT_CONTACT.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-slate-800 hover:text-[#1D4ED8] transition-colors tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 text-[#3D286B]" aria-hidden="true" />
              <span>{CLIENT_CONTACT.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-[72px]">
        <Link href="/" className="flex items-center shrink-0" aria-label="Pragati Enterprise Home">
          <Image
            src="/assets/logo/pragati-enterprise-logo.webp"
            alt="Pragati Enterprise Logo"
            width={155}
            height={70}
            priority
            className="h-12 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          <Link
            href="/"
            className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors ${
              pathname === "/"
                ? "text-[#1D4ED8] bg-blue-50/70"
                : "text-slate-700 hover:text-[#1D4ED8] hover:bg-slate-50"
            }`}
          >
            Home
          </Link>
          <Link
            href="/about-us/"
            className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors ${
              pathname === "/about-us/"
                ? "text-[#1D4ED8] bg-blue-50/70"
                : "text-slate-700 hover:text-[#1D4ED8] hover:bg-slate-50"
            }`}
          >
            About Us
          </Link>

          {/* Services Mega Menu Trigger */}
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
              aria-controls="services-mega-menu"
              className={`inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                isServiceActive || megaOpen
                  ? "text-[#1D4ED8] bg-blue-50/70"
                  : "text-slate-700 hover:text-[#1D4ED8] hover:bg-slate-50"
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${megaOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>

            {megaOpen && (
              <div
                id="services-mega-menu"
                className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[720px] max-w-[92vw]"
              >
                <div className="rounded-lg border border-slate-200 bg-white shadow-xl p-6">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Applied Technology Solutions
                      </p>
                      <p className="text-xs text-slate-600">
                        Complete surveillance, networking, access control, voice & smart automation systems
                      </p>
                    </div>
                    <Link
                      href="/services/"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline"
                    >
                      All Services Overview
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                    {SERVICE_GROUPS.map((group) => (
                      <div key={group.label}>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-2">
                          {group.label}
                        </p>
                        <ul className="space-y-1.5">
                          {group.slugs.map((slug) => {
                            const svc = NAV_SERVICES.find((s) => s.slug === slug);
                            if (!svc) return null;
                            return (
                              <li key={svc.slug}>
                                <Link
                                  href={svc.href}
                                  className="block rounded-md px-2.5 py-2 hover:bg-slate-50 transition-colors group"
                                >
                                  <span className="block text-sm font-medium text-slate-900 group-hover:text-[#1D4ED8]">
                                    {svc.title}
                                  </span>
                                  <span className="block text-xs text-slate-600 line-clamp-1">
                                    {svc.shortSummary}
                                  </span>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/testimonials/"
            className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors ${
              pathname === "/testimonials/"
                ? "text-[#1D4ED8] bg-blue-50/70"
                : "text-slate-700 hover:text-[#1D4ED8] hover:bg-slate-50"
            }`}
          >
            Testimonials
          </Link>
          <Link
            href="/contact-us/"
            className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors ${
              pathname === "/contact-us/"
                ? "text-[#1D4ED8] bg-blue-50/70"
                : "text-slate-700 hover:text-[#1D4ED8] hover:bg-slate-50"
            }`}
          >
            Contact Us
          </Link>
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/contact-us/#enquiry-form"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#3D286B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#28194A] transition-colors"
          >
            Request a Quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-slate-200 bg-white px-4 py-5 space-y-2 max-h-[82vh] overflow-y-auto"
        >
          <Link
            href="/"
            className="block rounded-md px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-50"
          >
            Home
          </Link>
          <Link
            href="/about-us/"
            className="block rounded-md px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-50"
          >
            About Us
          </Link>

          <div>
            <button
              type="button"
              onClick={() => setMobileServicesOpen((prev) => !prev)}
              aria-expanded={mobileServicesOpen}
              className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-50"
            >
              <span>Services</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
            {mobileServicesOpen && (
              <div className="mt-1 ml-3 border-l border-slate-200 pl-3 space-y-1">
                <Link
                  href="/services/"
                  className="block rounded-md px-3 py-2 text-sm font-semibold text-[#1D4ED8] hover:bg-slate-50"
                >
                  All Services Overview
                </Link>
                {NAV_SERVICES.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={svc.href}
                    className="block rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                  >
                    {svc.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/testimonials/"
            className="block rounded-md px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-50"
          >
            Testimonials
          </Link>
          <Link
            href="/contact-us/"
            className="block rounded-md px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-50"
          >
            Contact Us
          </Link>

          <div className="pt-3 border-t border-slate-200 space-y-2">
            <Link
              href="/contact-us/#enquiry-form"
              className="flex w-full items-center justify-center gap-2 rounded-md bg-[#3D286B] px-4 py-3 text-sm font-semibold text-white"
            >
              Request a Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <div className="flex flex-col gap-2 pt-2 text-sm text-slate-600">
              <a
                href={CLIENT_CONTACT.phoneHref}
                className="inline-flex items-center gap-2 font-medium text-slate-800"
              >
                <Phone className="h-4 w-4 text-[#3D286B]" aria-hidden="true" />
                {CLIENT_CONTACT.phoneDisplay}
              </a>
              <a
                href={CLIENT_CONTACT.emailHref}
                className="inline-flex items-center gap-2"
              >
                <Mail className="h-4 w-4 text-[#3D286B]" aria-hidden="true" />
                {CLIENT_CONTACT.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
