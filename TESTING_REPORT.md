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

---

## 5. Deployed Vercel Preview Verification (`https://pragati-enterprise-preview.vercel.app`)

Verified directly against the live Vercel preview deployment:

- **All 13 Public Routes:** Returned HTTP `200`, `1` `<h1>` per page, and `0` external image URLs.
- **Preview Indexing Disabled:** All 13 routes returned HTTP header `X-Robots-Tag: noindex, nofollow` and `<meta name="robots" content="noindex, nofollow">`; `/robots.txt` returned `User-Agent: *\nDisallow: /`.
- **404 & Enquiry API:** Unknown routes returned HTTP `404`; `POST /api/enquiry/` without SMTP credentials returned HTTP `503` (`EMAIL_NOT_CONFIGURED`) with honest UI fallback (zero simulated success).
- **Playwright Live Preview Check:** Zero horizontal overflow across all 7 viewports (`320px`, `375px` all 13 pages, `390px`, `768px`, `1024px`, `1440px` all 13 pages, `1920px`), `0` broken visible images, `0` console/page errors, and all 5 interactive tests (`megaMenuOpens`, `heroCarouselSwitches`, `formClientValidation`, `formHonestUnconfiguredState`, `mobileMenuOpens`) passed.
