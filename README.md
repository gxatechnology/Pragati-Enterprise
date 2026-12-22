# Pragati Enterprise — Complete Website Modernization

**Developed by:** GXA Technologies  
**Client:** Pragati Enterprise ([https://www.pragatient.in/](https://www.pragatient.in/))  
**Tech Stack:** Next.js 16.5.3 (App Router), React 19, TypeScript 5.8, Tailwind CSS 4, Lucide Icons, Nodemailer  

---

## Project Overview

This repository contains the complete, modern, WordPress-independent web application replacing the legacy WordPress/Enfold site at `https://www.pragatient.in/`. All 12 original public pages plus a new `/services/` overview page, all 30 local visual assets (optimized to WebP with original backups retained), enterprise SEO metadata, JSON-LD structured data, XML sitemap, and a validated server-side enquiry workflow (`/api/enquiry/`) are included.

---

## Local Development

### Prerequisites
- Node.js 20+ (verified on Node.js `v24.18.0`)
- npm 10+ (verified on npm `11.16.0`)

### Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables:
   Copy `.env.example` to `.env.local` and set the required values:
   ```bash
   cp .env.example .env.local
   ```
   - Set `NEXT_PUBLIC_SITE_URL` (`https://www.pragatient.in` in production, or your preview URL in staging).
   - Set `NEXT_PUBLIC_ALLOW_INDEXING=false` for preview/staging deployments and `true` only for the approved production domain.
   - Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `ENQUIRY_FROM_EMAIL`, `ENQUIRY_TO_EMAIL` (or `ENQUIRY_WEBHOOK_URL`) to enable automated enquiry email dispatch.
   - Optionally set `NEXT_PUBLIC_WHATSAPP_NUMBER` once the business owner confirms WhatsApp activation on `+91 99674 35555`.

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Validate & build for production:
   ```bash
   npm run lint
   npm run typecheck
   npm run build
   npm run start
   ```

---

## Project Structure

- `src/app/` — App Router pages (13 public routes + `sitemap.ts`, `robots.ts`, `not-found.tsx`, and `api/enquiry/route.ts`)
- `src/components/` — Reusable UI components (`Header`, `Footer`, `HeroCarousel`, `EnquiryForm`, `ServicePageTemplate`, `VendorStrip`, `Breadcrumbs`)
- `src/data/` — Structured business and service content (`site.ts`, `services.ts`)
- `src/lib/` — Metadata and JSON-LD builders (`seo.ts`)
- `public/assets/` — Locally stored optimized WebP assets organized by category (`logo/`, `banners/`, `services/`, `products/`, `testimonials/`, `company/`, `icons/`) plus original backups in `public/assets/originals/`

---

## Documentation Suite

- [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md) — Architecture, design system, and technology choices
- [CONTENT_MIGRATION_REPORT.md](./CONTENT_MIGRATION_REPORT.md) — Page-by-page comparison between legacy WordPress and the modernized Next.js site
- [ASSET_MANIFEST.md](./ASSET_MANIFEST.md) — Complete inventory of all 30 downloaded and WebP-optimized local assets
- [SEO_IMPLEMENTATION_REPORT.md](./SEO_IMPLEMENTATION_REPORT.md) — Resolution of legacy SEO audit findings and indexing controls
- [LINK_AUDIT_REPORT.md](./LINK_AUDIT_REPORT.md) — Internal link, route, redirect, and 404 verification
- [PERFORMANCE_REPORT.md](./PERFORMANCE_REPORT.md) — Measured Lighthouse and Core Web Vitals metrics
- [TESTING_REPORT.md](./TESTING_REPORT.md) — Automated HTTP, TypeScript, ESLint, Playwright multi-viewport, and form API testing results
- [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) — Preview/staging and production cutover checklist
