# Project Overview — Pragati Enterprise Website Modernization

**Prepared by:** GXA Technologies  
**Source Site:** `https://www.pragatient.in/`  

---

## 1. Architecture & Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| Framework | Next.js 16.5.3 (App Router, Turbopack) | Static generation for all 13 public pages (`○`), dynamic API route (`ƒ`), image optimization, trailing-slash routing |
| Language | TypeScript 5.8 (`strict: true`) | End-to-end type safety across structured content, components, and API handlers |
| Styling | Tailwind CSS 4 (`@tailwindcss/postcss`) | Utility-first enterprise design system with custom CSS variables |
| Typography | `Plus Jakarta Sans` & `Inter` via `next/font/google` | Self-hosted Google Fonts with zero layout shift (`display: "swap"`) |
| Icons | `lucide-react` | Clean technical UI icons |
| Enquiry Transport | `nodemailer` + optional Webhook | Server-side SMTP/webhook dispatch with strict validation and honest unconfigured state |

---

## 2. Visual Identity & Design System

The visual system is derived directly from Pragati Enterprise's original circuit-board logo (`Logo.jpg`) and light corporate IT engineering standards:

- **Primary Brand Indigo:** `#3D286B` (sampled from the original Pragati Enterprise wordmark) and `#28194A`
- **Primary Interactive Blue:** `#1D4ED8` / `#1E40AF` (WCAG AA compliant on white and cool grey)
- **Signal Crimson Accent:** `#C83228` (sparingly applied circuit indicator dot matching the logo's red nodes)
- **Surfaces:** `#FFFFFF` primary canvas, `#F6F8FB` subtle slate-tinted alternating bands, `#E2E8F0` architectural hairline borders
- **Typography:** `Plus Jakarta Sans` for headings (`letter-spacing: -0.02em`), `Inter` for body copy and `tabular-nums` contact/spec metrics

---

## 3. Site Map & URL Preservation

All 12 legacy WordPress URLs are preserved verbatim with `trailingSlash: true` in `next.config.ts`, joined by the new `/services/` overview route:

1. `/` — Home
2. `/about-us/` — About Us
3. `/services/` — All Services Overview *(new)*
4. `/cctv-wired-wireless/` — CCTV – Wired & Wireless
5. `/pos-machine-inventory-software/` — POS Machine & Inventory Software
6. `/epabx-intercom-system/` — EPABX & Intercom System
7. `/time-attendance/` — Time Attendance
8. `/home-automation/` — Home Automation
9. `/wi-fi-set-up/` — Wi-Fi Set up
10. `/nas-network-attached-storage/` — NAS (Network Attached Storage)
11. `/office-peripheral/` — Office Peripheral
12. `/testimonials/` — Testimonials
13. `/contact-us/` — Contact Us

Permanent HTTP `308` redirects are also configured for convenience/short paths (`/cctv/`, `/inventory-control/`, `/epabx/`, `/wifi-setup/`, `/nas-setup/`).

---

## 4. Key Functional Components

- **`Header.tsx`:** Sticky enterprise top contact bar + main navbar with original logo, hover/click-pinned Services mega-menu covering all 8 solutions across 4 categories, `Request a Quote` CTA, and accessible mobile navigation drawer.
- **`HeroCarousel.tsx`:** Interactive 4-slide hardware/solution showcase driven by the 4 original Pragati Enterprise banners with reduced-motion support.
- **`ServicePageTemplate.tsx`:** Unified enterprise layout for all 8 service pages featuring breadcrumbs, hero, technical overview, key capabilities, product gallery with specs, protocol comparisons (for Home Automation), benefits, deployment environments, related services, and an inline service-preselected `EnquiryForm`.
- **`EnquiryForm.tsx` & `/api/enquiry/`:** Full-stack validation (client + server), honeypot + timing anti-spam protection, IP rate limiting, Nodemailer SMTP + Webhook support, and an honest `503 EMAIL_NOT_CONFIGURED` fallback that surfaces a pre-filled `mailto:` and click-to-call prompt rather than faking delivery.
