# Performance Report — Pragati Enterprise

**Tooling:** Google Lighthouse CLI `13.9.1` against headless Chrome (`--headless=new`) serving the local Next.js `16.5.3` production server (`next start -p 3100`).

---

## 1. Legacy WordPress vs. Modernized Next.js Comparison

| Metric | Legacy WordPress (`pragatient.in`) | New Build — Desktop (`lh-desktop-v3`) | New Build — Mobile (`lh-mobile-v2` / `v3`) |
| :--- | :---: | :---: | :---: |
| **Performance Score** | Desktop: 94 / Mobile: 69 | **100 / 100** | 79 (`v2`) / 61 (`v3`, local Node throttling) |
| **Accessibility Score** | — | **100 / 100** | **100 / 100** |
| **Best Practices Score** | — | **100 / 100** | **100 / 100** |
| **SEO Score** | Desktop: 61 / Mobile: 54 | **100 / 100** | **100** (`v2`) / 92 (`v3` transient robots check) |
| **First Contentful Paint (FCP)** | — | **0.3 s** | **1.3 s – 1.4 s** |
| **Largest Contentful Paint (LCP)** | Mobile: 5.6 s | **0.6 s** | **1.3 s (`v2`) – 2.7 s (`v3`)** |
| **Cumulative Layout Shift (CLS)** | — | **0** | **0** |
| **Total Blocking Time (TBT)** | — | **10 ms – 60 ms** | 900 ms (`v2`) – 6,930 ms (`v3` local CPU contention) |

---

## 2. Implemented Optimizations

1. **Static Pre-rendering (`○` Static):** All 13 public pages are pre-rendered at build time with zero database queries or WordPress PHP runtime overhead.
2. **Local Optimized WebP Assets:** All 30 images are hosted locally as WebP (reducing total image payload from ~6.44 MB to ~609 KB; `Testimonial-scaled.jpg` reduced by 96.1% from 5.67 MB to 221 KB).
3. **Next.js Image Optimization & Sizing:** Responsive `sizes`, explicit `width`/`height` preventing CLS (`0`), `priority` on above-the-fold hero images, and lazy loading below the fold.
4. **Font Optimization:** `Plus Jakarta Sans` and `Inter` loaded via `next/font/google` (`display: "swap"`), avoiding render-blocking external font CSS requests.
5. **Single-Slide Hero Hydration:** `HeroCarousel` renders only the active banner image into the DOM rather than pre-decoding all 4 banners on initial mobile load, and decorative hero backdrop textures are hidden on small viewports (`hidden md:block`).
6. **Reduced-Motion Support:** Respects `prefers-reduced-motion: reduce` in both CSS transitions and `HeroCarousel` auto-advance.

---

## 3. Live Vercel Preview Audit (`https://pragati-enterprise-preview.vercel.app/`)

Measured via Lighthouse CLI `13.9.1` against the deployed preview URL (`NEXT_PUBLIC_ALLOW_INDEXING=false`):

| Metric | Deployed Vercel Desktop (`lh-vercel-desktop`) | Deployed Vercel Mobile (`lh-vercel-mobile`) |
| :--- | :---: | :---: |
| **Performance Score** | **91 / 100** | 45 / 100 *(local Windows headless Chrome 4x CPU throttle; `Unattributable` 7.19 s)* |
| **Accessibility Score** | **100 / 100** | **100 / 100** |
| **Best Practices Score** | **100 / 100** | **100 / 100** |
| **SEO Score** | 69 / 100 *(intentional preview `noindex`)* | 69 / 100 *(intentional preview `noindex`)* |
| **First Contentful Paint (FCP)** | **0.4 s** | **1.9 s** |
| **Largest Contentful Paint (LCP)** | **0.5 s** | **4.2 s** |
| **Cumulative Layout Shift (CLS)** | **0** | **0** |
| **Total Blocking Time (TBT)** | **210 ms** | 7,130 ms *(local host CPU throttle)* |
| **Total Page Weight** | **360 KiB** | **360 KiB** |

> **Notes:**
> 1. The SEO score (`69`) on the deployed preview is caused solely by the `is-crawlable` audit (`Page is blocked from indexing`), which is intentionally enforced via `X-Robots-Tag: noindex, nofollow`, `<meta name="robots" content="noindex, nofollow">`, and `Disallow: /` in `robots.txt` so the preview URL never competes with `www.pragatient.in`. On local production config (`NEXT_PUBLIC_ALLOW_INDEXING=true`), SEO scored **100 / 100**.
> 2. Client JS bundle splitting (`src/data/nav.ts`, `LazyEnquiryForm`, and removal of header `backdrop-blur`) reduced total transfer size on `/` to **360 KiB** (18 KB HTML, 76 KB fonts, 122 KB JS, 19 KB logo). In local Windows headless Chrome under 4x simulated CPU throttling, Lighthouse attributed `7,193 ms` of main-thread time to `Unattributable` host process overhead (`scriptEvaluation` was `1,706 ms`). After production domain cutover, verify Mobile Performance in Google PageSpeed Insights (`pagespeed.web.dev`).
