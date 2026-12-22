# SEO Implementation Report — Pragati Enterprise

**Audited Against:** Legacy WordPress Site (`https://www.pragatient.in/`)  
**Implemented In:** `src/lib/seo.ts`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/layout.tsx`, and all 13 page modules  

---

## 1. Resolution of Legacy Website SEO Defects

| # | Legacy Audit Defect | Resolution in Modernized Build | Verification Status |
| :---: | :--- | :--- | :--- |
| 1 | All 12 main pages contained `noindex, nofollow` | Controlled cleanly via `isIndexingAllowed()`: production domain (`pragatient.in` with `NEXT_PUBLIC_ALLOW_INDEXING=true` or default prod config) outputs `index, follow`; preview/staging deployments automatically emit `noindex, nofollow` and `Disallow: /`. | Verified in `audit_report.json` (`robots_meta: "index, follow"` on all 13 pages in prod config) |
| 2 | Three standard sitemap URLs returned `404` (`sitemap.xml`, `sitemap_index.xml`, `wp-sitemap.xml`) | Implemented dynamic `src/app/sitemap.ts` serving valid XML at `/sitemap.xml` listing all 13 canonical pages (`https://www.pragatient.in/...`). | Verified (`200 OK`, 13 `<loc>` URLs) |
| 3 | All 12 pages lacked meta descriptions | Added unique, service-specific `<meta name="description">` (131–228 chars) on every route via `buildPageMetadata()`. | Verified (`unique_descriptions: true` across all 13 pages) |
| 4 | Homepage had no `<h1>` | Added semantic `<h1>` (*"Enterprise Surveillance, Networking & Smart Automation Infrastructure"*) and clean `<h1>` → `<h2>` → `<h3>` hierarchy across all 13 pages. | Verified (`h1_count: 1` on all 13 pages) |
| 5 | 28 of 29 image URLs lacked descriptive ALT text | Every informative image uses descriptive ALT text; decorative backdrop uses `alt=""` with `aria-hidden="true"`. | Verified (`zero_missing_alt: true`, Lighthouse SEO `100/100`) |
| 6 | JSON-LD structured data not detected | Implemented `LocalBusiness` JSON-LD globally (`layout.tsx`), `BreadcrumbList` on all 12 subpages, and `Service` schema on all 8 service pages. | Verified (`jsonld_valid: true` on all 13 pages) |
| 7 | Homepage social sharing metadata missing | Added Open Graph (`og:type`, `og:locale`, `og:url`, `og:site_name`, `og:title`, `og:description`, `og:image`) and Twitter Card metadata on all 13 pages. | Verified (`has_og: true` on all 13 pages) |
| 8 | Four homepage links used legacy `http://` URLs | All internal links use relative App Router `<Link>` routes; canonicals, sitemap, and JSON-LD enforce `https://www.pragatient.in/...`. | Verified (`zero_hotlinks: true`, 0 `http://` links) |

---

## 2. Preview vs. Production Indexing Guardrail

To ensure temporary preview/staging URLs never compete with `https://www.pragatient.in/` in search engines:

- When `NEXT_PUBLIC_ALLOW_INDEXING=false`, or `VERCEL_ENV=preview`, or `NEXT_PUBLIC_SITE_URL` does not target `pragatient.in`, `isIndexingAllowed()` returns `false`:
  - Every page emits `<meta name="robots" content="noindex, nofollow">`
  - `/robots.txt` emits `User-agent: *\nDisallow: /`
- When deployed for production on `https://www.pragatient.in` with `NEXT_PUBLIC_ALLOW_INDEXING=true`:
  - Every public page emits `index, follow` with `https://www.pragatient.in/...` canonicals
  - `/robots.txt` allows `/` (disallowing `/api/`) and references `https://www.pragatient.in/sitemap.xml`
