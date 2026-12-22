import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappHref = SITE_CONFIG.contact.whatsappNumber
    ? `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
        "Hello Pragati Enterprise, I would like to enquire about your technology solutions."
      )}`
    : null;

  return (
    <footer className="border-t border-slate-200 bg-[#111827] text-slate-300">
      <div className="h-1 w-full bg-gradient-to-r from-[#39236C] via-[#244BD7] to-[#39236C]" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-28 md:pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center rounded-md bg-white px-3 py-2"
              aria-label="Pragati Enterprise Home"
            >
              <Image
                src="/assets/logo/pragati-enterprise-logo.webp"
                alt="Pragati Enterprise"
                width={155}
                height={70}
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Pragati Enterprise delivers applied technology solutions—combining traditional
              business integrity with modern surveillance, networking, access control, voice,
              and automation systems for offices, retail, and homes.
            </p>
            <p className="text-xs text-slate-400">
              Founded by <span className="text-slate-200 font-medium">{SITE_CONFIG.founder.name}</span>
            </p>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-100 mb-4">
              Company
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
                <Link href="/services/" className="hover:text-white transition-colors">
                  All Services
                </Link>
              </li>
              <li>
                <Link href="/testimonials/" className="hover:text-white transition-colors">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link href="/contact-us/" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Service links */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-100 mb-4">
              Solutions
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link href={svc.href} className="hover:text-white transition-colors">
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-3 space-y-3.5 text-sm">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-100 mb-4">
              Mumbai Office
            </h2>
            <div className="flex items-start gap-2.5 text-slate-400">
              <MapPin className="h-4 w-4 shrink-0 text-blue-400 mt-0.5" aria-hidden="true" />
              <address className="not-italic leading-relaxed">
                {SITE_CONFIG.contact.address.line1},
                <br />
                {SITE_CONFIG.contact.address.line2},
                <br />
                {SITE_CONFIG.contact.address.city} – {SITE_CONFIG.contact.address.postalCode}
              </address>
            </div>
            <div>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="inline-flex items-center gap-2.5 text-slate-200 hover:text-white font-medium tabular-nums"
              >
                <Phone className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
            </div>
            <div>
              <a
                href={SITE_CONFIG.contact.emailHref}
                className="inline-flex items-center gap-2.5 text-slate-300 hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                {SITE_CONFIG.contact.email}
              </a>
            </div>
            {whatsappHref && (
              <div>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-emerald-700/60 bg-emerald-950/60 px-3 py-1.5 text-xs font-medium text-emerald-200 hover:bg-emerald-900/70"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  WhatsApp Enquiry
                </a>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {year} Pragati Enterprise. All rights reserved.</p>
          <p>
            Modernized by <span className="text-slate-300 font-medium">{SITE_CONFIG.developerCredit}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
