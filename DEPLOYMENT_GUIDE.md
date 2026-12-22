# Deployment Guide — Pragati Enterprise

**Important Safety Rule:** Do **not** modify the existing live `https://www.pragatient.in/` WordPress installation, DNS records, or hosting until client review and explicit production cutover approval are completed.

---

## 1. Stage 1 — Temporary Preview / Staging Deployment

Deploy the repository to Vercel (recommended for Next.js App Router + `/api/enquiry/` route) or any Node.js 20+ hosting environment.

### Environment Variables for Preview / Staging

Set these in the preview host dashboard (never commit `.env.local`):

```env
NEXT_PUBLIC_SITE_URL=https://your-preview-domain.vercel.app
NEXT_PUBLIC_ALLOW_INDEXING=false
NEXT_PUBLIC_WHATSAPP_NUMBER=
SMTP_HOST=smtp.yourprovider.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-smtp-username
SMTP_PASS=your-smtp-password
ENQUIRY_FROM_EMAIL=noreply@pragatient.in
ENQUIRY_TO_EMAIL=pratik@pragatient.in
```

### Why `NEXT_PUBLIC_ALLOW_INDEXING=false` Is Mandatory in Staging
- Ensures every page outputs `<meta name="robots" content="noindex, nofollow">`.
- Ensures `/robots.txt` outputs `Disallow: /`.
- Prevents the staging/preview domain from competing with `www.pragatient.in` in Google Search.

---

## 2. Stage 2 — SMTP / Email Delivery Configuration

The enquiry endpoint (`src/app/api/enquiry/route.ts`) requires either SMTP credentials (`SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`) or `ENQUIRY_WEBHOOK_URL` to dispatch submissions.

- **Without SMTP/Webhook:** Submissions return HTTP `503` (`EMAIL_NOT_CONFIGURED`) and the UI displays direct phone (`+91 99674 35555`) and pre-filled email (`mailto:pratik@pragatient.in`) options—never showing a false confirmation.
- **With SMTP Configured:** Submissions send a formatted HTML + plain-text email to `ENQUIRY_TO_EMAIL` with `replyTo` set to the enquirer's email address.

---

## 3. Stage 3 — Production Cutover Checklist (After Client Approval)

1. **Owner Confirmations:**
   - Confirm whether `+91 99674 35555` should be enabled as `NEXT_PUBLIC_WHATSAPP_NUMBER=919967435555`.
   - Confirm any additional product models/SKUs for `/office-peripheral/` if desired.
   - Verify production SMTP credentials and recipient inbox (`pratik@pragatient.in`).
2. **Switch Environment Variables to Production:**
   ```env
   NEXT_PUBLIC_SITE_URL=https://www.pragatient.in
   NEXT_PUBLIC_ALLOW_INDEXING=true
   ```
3. **Trigger Fresh Production Build:**
   Ensure `sitemap.xml`, `robots.txt`, canonical `<link>` tags, and `<meta name="robots" content="index, follow">` reflect `https://www.pragatient.in/`.
4. **Domain & SSL Cutover:**
   - Attach `www.pragatient.in` (and redirect apex `pragatient.in` → `www.pragatient.in` via 301/308 at DNS/hosting edge).
   - Verify valid TLS/HTTPS certificate on both `www.pragatient.in` and `pragatient.in`.
5. **Post-Cutover Verification:**
   - Confirm all 13 routes return `200 OK` over HTTPS.
   - Confirm `/sitemap.xml` lists all 13 `https://www.pragatient.in/...` URLs and `/robots.txt` allows crawling.
   - Submit `https://www.pragatient.in/sitemap.xml` in Google Search Console and request indexing for `/`.
   - Submit a live test enquiry through `/contact-us/` and confirm email receipt in `pratik@pragatient.in`.
   - Run PageSpeed Insights on live `https://www.pragatient.in/` to verify CDN-backed mobile & desktop Core Web Vitals.
