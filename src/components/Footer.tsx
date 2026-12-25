import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { CATEGORIES } from "@/data/categories";
import { buildWhatsAppEnquiryUrl, SITE_CONFIG } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappHref = buildWhatsAppEnquiryUrl();

  return (
    <footer className="border-t border-slate-200 bg-[#10233F] text-slate-300">
      <div
        className="h-1 w-full bg-gradient-to-r from-[#10233F] via-[#C79532] to-[#1456D8]"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-28 md:pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" aria-label="Pragati Enterprises Home" className="inline-block">
              <BrandLogo darkSurface />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300">
              Pragati Enterprises supplies electrical hardware and industrial packaging products
              from Ispat Nagar, Kanpur—covering ceiling fan boxes, concealed boxes, modular
              boxes, junction boxes, PVC fittings, conduit bends, box covers, wrapping film
              rolls, and packing tapes.
            </p>
            <p className="text-xs text-slate-300">
              Contact:{" "}
              <span className="text-white font-semibold">
                {SITE_CONFIG.contact.contactPerson}
              </span>
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#E5B85C] mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about-us/" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products/" className="hover:text-white transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/gallery/" className="hover:text-white transition-colors">
                  Gallery &amp; Videos
                </Link>
              </li>
              <li>
                <Link href="/contact-us/" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#E5B85C] mb-4">
              Product Categories
            </h2>
            <ul className="space-y-2.5 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/products/?category=${cat.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kanpur Office */}
          <div className="lg:col-span-3 space-y-3.5 text-sm">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#E5B85C] mb-4">
              Kanpur Office
            </h2>
            <div className="flex items-start gap-2.5 text-slate-300">
              <MapPin className="h-4 w-4 shrink-0 text-[#E5B85C] mt-0.5" aria-hidden="true" />
              <div className="space-y-1.5">
                <address className="not-italic leading-relaxed">
                  {SITE_CONFIG.contact.address.line1},
                  <br />
                  {SITE_CONFIG.contact.address.line2}, {SITE_CONFIG.contact.address.city},
                  <br />
                  {SITE_CONFIG.contact.address.state} – {SITE_CONFIG.contact.address.postalCode}
                </address>
                <a
                  href={SITE_CONFIG.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-xs font-semibold text-[#E5B85C] hover:underline"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>
            <div>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="inline-flex items-center gap-2.5 text-white hover:text-[#E5B85C] font-semibold tabular-nums"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#E5B85C]" aria-hidden="true" />
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
            </div>
            <div>
              <a
                href={SITE_CONFIG.contact.emailHref}
                className="inline-flex items-center gap-2.5 text-slate-200 hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#E5B85C]" aria-hidden="true" />
                {SITE_CONFIG.contact.email}
              </a>
            </div>
            <div className="pt-1">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#15803D] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#166534] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-700/70 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300">
          <p>© {year} Pragati Enterprises. All rights reserved.</p>
          <p>
            Developed by{" "}
            <span className="text-white font-semibold">{SITE_CONFIG.developerCredit}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
