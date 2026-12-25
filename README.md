# Pragati Enterprises — Electrical Hardware & Fitting Products Website (V3.1)

Modern Next.js (App Router, TypeScript, Tailwind CSS) catalogue website for **Pragati Enterprises**, located in Ispat Nagar, Saraimita, Kanpur, Uttar Pradesh. Built locally by **GXA Technologies** on branch `v3.1-electrical-catalogue` (V2.0 is preserved separately on `archive/v2-it-services` and `main`).

## Verified Business Identity
- **Business Name:** Pragati Enterprises
- **Contact Person:** Siddhartha Jain
- **Phone / WhatsApp:** `+91 80906 88880` (`https://wa.me/918090688880`)
- **Email:** `siddharthajain606@gmail.com`
- **Address:** New Popular Dharm Kanta, I-13, Ispat Nagar, Saraimita, Kanpur, Uttar Pradesh – 208020, India

## Routes
- `/` — Homepage (Hero showcase, marquee, 8 categories, featured electrical & packaging products, videos, enquiry section)
- `/products/` — Searchable & category-filterable catalogue (`22` products across `8` categories, including Industrial Packaging Products)
- `/products/[slug]/` — Interactive multi-angle gallery, muted product demo videos, specs, related items, WhatsApp & bulk enquiry CTAs
- `/gallery/` — Original muted client inspection videos (`6`) and category photo showcase
- `/about-us/` — Business profile & verified Kanpur supply overview
- `/contact-us/` — Kanpur contact details, phone/WhatsApp/email/Google Maps CTAs, and bulk enquiry form
- `/api/enquiry/` — Server-validated enquiry endpoint (returns honest `503 EMAIL_NOT_CONFIGURED` until SMTP/webhook credentials are set in `.env`)

## Local Commands
```bash
npm ci
npm run lint
npm run typecheck
npm run build
npm run start
```

## Audit & Migration Reports
- [V3_3_AUDIT_AND_BRANDING_REPORT.md](./V3_3_AUDIT_AND_BRANDING_REPORT.md)
- [PRODUCT_MAPPING_REPORT.md](./PRODUCT_MAPPING_REPORT.md)
- [IMAGE_MIGRATION_REPORT.md](./IMAGE_MIGRATION_REPORT.md)
- [PRODUCT_CATALOGUE_REPORT.md](./PRODUCT_CATALOGUE_REPORT.md)
- [BUSINESS_DATA_CORRECTION_REPORT.md](./BUSINESS_DATA_CORRECTION_REPORT.md)
- [V3_TESTING_REPORT.md](./V3_TESTING_REPORT.md)
