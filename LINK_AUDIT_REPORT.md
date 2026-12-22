# Link Audit Report — Pragati Enterprise

**Audit Script:** `audit_site.py` executed against live Next.js production server (`http://127.0.0.1:3100`)  
**Result:** **0 broken internal links, 0 broken local assets, 5/5 permanent redirects verified, 404 verified**

---

## 1. Public Route Verification (13/13 HTTP 200)

| Route | HTTP Status | Canonical Target | H1 Count |
| :--- | :---: | :--- | :---: |
| `/` | `200` | `https://www.pragatient.in/` | `1` |
| `/about-us/` | `200` | `https://www.pragatient.in/about-us/` | `1` |
| `/services/` | `200` | `https://www.pragatient.in/services/` | `1` |
| `/cctv-wired-wireless/` | `200` | `https://www.pragatient.in/cctv-wired-wireless/` | `1` |
| `/pos-machine-inventory-software/` | `200` | `https://www.pragatient.in/pos-machine-inventory-software/` | `1` |
| `/epabx-intercom-system/` | `200` | `https://www.pragatient.in/epabx-intercom-system/` | `1` |
| `/time-attendance/` | `200` | `https://www.pragatient.in/time-attendance/` | `1` |
| `/home-automation/` | `200` | `https://www.pragatient.in/home-automation/` | `1` |
| `/wi-fi-set-up/` | `200` | `https://www.pragatient.in/wi-fi-set-up/` | `1` |
| `/nas-network-attached-storage/` | `200` | `https://www.pragatient.in/nas-network-attached-storage/` | `1` |
| `/office-peripheral/` | `200` | `https://www.pragatient.in/office-peripheral/` | `1` |
| `/testimonials/` | `200` | `https://www.pragatient.in/testimonials/` | `1` |
| `/contact-us/` | `200` | `https://www.pragatient.in/contact-us/` | `1` |

---

## 2. Permanent Redirects (`308`) & 404 Handling

Configured in `next.config.ts`:

| Legacy / Short Path | Status | Destination | Verified |
| :--- | :---: | :--- | :---: |
| `/inventory-control/` | `308` | `/pos-machine-inventory-software/` | Yes |
| `/nas-setup/` | `308` | `/nas-network-attached-storage/` | Yes |
| `/cctv/` | `308` | `/cctv-wired-wireless/` | Yes |
| `/epabx/` | `308` | `/epabx-intercom-system/` | Yes |
| `/wifi-setup/` | `308` | `/wi-fi-set-up/` | Yes |

- **Unknown Route Check (`/non-existent-page-check/`):** Returns HTTP `404` with custom accessible `src/app/not-found.tsx` UI.

---

## 3. Asset & Internal Link Totals

- **Unique Internal `<a href>` Paths Checked:** 13 (`internal_link_failures: []`)
- **Unique Image URLs / Next.js Optimized Assets Checked:** 38 (`asset_failures: []`)
- **External Hotlinks Detected:** 0 (`zero_hotlinks: true`)
- **Action Links Verified:**
  - `tel:+919967435555` (Header, Hero/Service CTAs, Contact Us, Footer)
  - `mailto:pratik@pragatient.in` (Header, Service CTAs, Contact Us, Footer, Enquiry fallback)
  - Google Maps directions link (`https://www.google.com/maps/search/?api=1&query=...`) on `/contact-us/`
  - Conditional WhatsApp link (`NEXT_PUBLIC_WHATSAPP_NUMBER`) disabled until owner verification
