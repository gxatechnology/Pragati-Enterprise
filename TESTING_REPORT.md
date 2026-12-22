# Testing & Quality Assurance Report — Pragati Enterprise

**Verification Date:** December 22, 2026  
**Verified Against:** Production build (`npm run build`) served via `npx next start -p 3100`

---

## 1. Static Code & Build Checks

| Check | Command | Outcome | Notes |
| :--- | :--- | :---: | :--- |
| ESLint | `npm run lint` | **Passed** | 0 errors, 0 warnings (`eslint-config-next/core-web-vitals` + `typescript`) |
| TypeScript | `npm run typecheck` | **Passed** | `tsc --noEmit` exited with code 0 |
| Production Build | `npm run build` | **Passed** | Compiled in 2.8s; 18/18 static pages generated; `/api/enquiry` dynamic route compiled |

---

## 2. Multi-Viewport Responsive & Browser Audit (Playwright + Chrome)

Tested across all 7 required viewport widths (`playwright_audit.js`):

| Viewport | Width x Height | Pages Audited | Horizontal Overflow | Visible Broken Images | Console / Page Errors |
| :--- | :--- | :---: | :---: | :---: | :---: |
| Mobile (Small) | `320 x 640` | 4 key pages | `0` (`scrollWidth: 320`) | `0` | `0` |
| Mobile (Standard) | `375 x 812` | **All 13 pages** | `0` (`scrollWidth: 375`) | `0` | `0` |
| Mobile (Modern) | `390 x 844` | 4 key pages | `0` (`scrollWidth: 390`) | `0` | `0` |
| Tablet | `768 x 1024` | 4 key pages | `0` (`scrollWidth: 768`) | `0` | `0` |
| Laptop | `1024 x 768` | 4 key pages | `0` (`scrollWidth: 1024`) | `0` | `0` |
| Desktop | `1440 x 900` | **All 13 pages** | `0` (`scrollWidth: 1440`) | `0` | `0` |
| Large Display | `1920 x 1080` | 4 key pages | `0` (`scrollWidth: 1920`) | `0` | `0` |

---

## 3. Functional & Interactive Tests

| Feature Tested | Method | Outcome |
| :--- | :--- | :---: |
| Desktop Services Mega-Menu | Playwright click/hover on `Services` button | **Passed** (`#services-mega-menu` visible; hover+click pinning verified) |
| Mobile Navigation Drawer | Playwright click on hamburger menu at `375px` | **Passed** (`#mobile-navigation` visible) |
| Hero Carousel Switcher | Playwright click on `Automation` tab | **Passed** (slide content updated to Z-Wave Home Automation) |
| Form Client-Side Validation | Empty form submit in browser | **Passed** (accessible error alerts rendered per required field) |
| Form API — `GET /api/enquiry/` | HTTP GET check | **Passed** (`405 Method Not Allowed`) |
| Form API — Invalid `POST` | HTTP POST with missing fields | **Passed** (`400 Bad Request` with `fieldErrors`) |
| Form API — Valid `POST` (No SMTP Configured) | Full browser submission & HTTP POST check | **Passed** (`503 EMAIL_NOT_CONFIGURED`; UI surfaces honest `Direct Enquiry Dispatch Required` notice with pre-filled `mailto:` and click-to-call fallback — zero fake success) |

---

## 4. Defects Found & Fixed During QA

1. **API Trailing-Slash Redirect on `POST`:** `trailingSlash: true` redirected `/api/enquiry` → `/api/enquiry/` (`308`). Updated `EnquiryForm.tsx` to call `/api/enquiry/` directly.
2. **Mega-Menu Hover + Click Conflict:** Moving onto the `Services` button triggered `onMouseEnter` (opening the menu) and immediately clicking toggled it closed. Separated `megaHover` and `megaPinnedPath` state in `Header.tsx`.
3. **Hero Carousel Tab Truncation:** Long tab labels truncated on desktop. Added concise `tabLabel` strings (`Surveillance`, `NAS & Storage`, `Attendance`, `Automation`).
4. **WCAG AA Color Contrast & Lighthouse Link Text:** Replaced `text-slate-400` and `text-slate-500` on light `#FFFFFF` / `#F6F8FB` backgrounds with `text-slate-600`, and replaced generic `"Learn More"` links with `"Explore {service.shortTitle}"`, raising Accessibility and Desktop SEO to `100/100`.
5. **Client JS Bundle & Preview Guardrail:** Extracted `src/data/nav.ts` and `LazyEnquiryForm.tsx` to keep large copy arrays out of client hydration chunks, and enforced `X-Robots-Tag: noindex, nofollow` on Vercel preview deployments.
6. **Version 2.0 UI/UX & Mobile Sticky Bar Clearance:** Added `MobileStickyBar.tsx`, dual-color `#39236C` / `#244BD7` design system, compact mobile first-screen hero, CSS 3D card elevation, and progressive `Reveal.tsx` scroll animations; increased footer mobile clearance to `pb-28` (`112px`) after Playwright detected copyright overlap at `320px`–`390px`, and changed `.reveal-item[data-reveal="pending"]` from `opacity: 0.01` to `opacity: 0` so Lighthouse Accessibility returned to `100/100`.

---

## 5. Version 2.0 Local Verification & Deployed Preview Checks

- **Version 2.0 Multi-Viewport QA (`qa_v2.js`):** Checked **all 13 pages at all 7 viewports** (`320px`, `375px`, `390px`, `768px`, `1024px`, `1440px`, `1920px` — 91 combinations total) with **0 horizontal overflow**, **0 broken visible images**, **0 external image URLs**, **0 console/page errors**, verified sticky bar visibility (`< 768px` visible, `>= 768px` hidden), verified `tel:+919967435555` active and WhatsApp gated disabled until owner verification, and verified footer copyright clearance above the sticky bar.
- **Version 2.0 Lighthouse (`lh-v2-mobile-final`, `lh-v2-desktop-final` on local `next start`):** Accessibility **100/100**, Best Practices **100/100**, SEO **100/100**, CLS **0**, Mobile LCP **1.1 s** (`FCP: 0.9 s`), Desktop LCP **0.8 s** (`FCP: 0.6 s`).
- **Previous Preview Verification (`https://pragati-enterprise-preview.vercel.app`, Version 1.0):** All 13 routes returned HTTP `200`, `X-Robots-Tag: noindex, nofollow`, `/robots.txt` `Disallow: /`, `404` on unknown routes, and `503 EMAIL_NOT_CONFIGURED` on `/api/enquiry/`.
