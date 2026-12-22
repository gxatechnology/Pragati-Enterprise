# Content Migration Report — Pragati Enterprise

**Source Audited:** `https://www.pragatient.in/` (WordPress 7.0.9 / Enfold Theme)  
**Target Build:** Next.js 16 App Router (`trailingSlash: true`)  

---

## 1. Page-by-Page Migration Matrix

| # | Original URL | New Route | Content Status | Assets Status | Improvements & Corrections Applied |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | `/` | `/` | Migrated & Restructured | All 13 home assets localized & WebP-optimized | Added proper `<h1>`, fixed erroneous Wi-Fi subtitle (`"IP camera/ Analog camera"` → `"Controller-based enterprise Wi-Fi..."`), integrated vendor strip (`CP PLUS`, `D-Link`, `EnGenius`, `eSSL`, `Cisco`, `Alcatel-Lucent`), added Company Overview, Why Choose Us, Industry Applications, Verified Testimonial preview, and Enquiry Form. |
| 2 | `/about-us/` | `/about-us/` | 100% Migrated | Vendor strip & logo localized | Structured company overview, 3 Vision points, 4 Cloud/24x7 product ranges, unique operational simplicity, and Pratik Khandelwal's founder biography into readable sections without altering facts. |
| 3 | `/cctv-wired-wireless/` | `/cctv-wired-wireless/` | 100% Migrated | `1.jpg`–`6.jpg` + banner localized | Preserved CCTV intro, DVR, NVR, Dome Camera, Bullet Camera, PTZ Camera, Fish Eye Camera, and IR Night Vision Camera descriptions with structured product cards and specs. |
| 4 | `/pos-machine-inventory-software/` | `/pos-machine-inventory-software/` | 100% Migrated | `pos.jpg`, `bs.jpg`, `Cash-Register-Scanner-2.jpg` localized | Preserved Point-of-Sale hardware/software (weighing scales, scanners, cash registers, EFTPOS, touchscreens, restaurant/grocery use cases) and Inventory Management (stock, orders, deliveries, BOM, work orders). |
| 5 | `/epabx-intercom-system/` | `/epabx-intercom-system/` | 100% Migrated | `a.jpg`, `epabx-intercom-500x500-1.jpg` localized | Preserved simultaneous voice control, conferencing, PRI (`1:100`), Analog (`1:1`), modular formats (`3:8`, `4:12`, `4:16`), and free internal intercom calling. |
| 6 | `/time-attendance/` | `/time-attendance/` | 100% Migrated | `Biometric-time-attendance-system-big-5.jpg`, `Data_Center_Biometric_Key.jpg` localized | Preserved in/out punch calculation, Biometric fingerprint, RFID cards, Eye/Retina iris, PIN entry, department/meal/break/work-type/output tracking. |
| 7 | `/home-automation/` | `/home-automation/` | 100% Migrated | `g.jpg`, `home-automation-300x225-1.jpg`, `nexia_banner1.jpg` localized | Improved readability of lighting/HVAC/locks overview, preserved X10/C-Bus/UPB, KNX, INSTEON, and Z-Wave protocol comparison, 4 wireless pillars (Simplicity, Reliability, Security, Value), and 6 Z-Wave capabilities. |
| 8 | `/wi-fi-set-up/` | `/wi-fi-set-up/` | 100% Migrated | `7.jpg`, `8.jpg`, `linksys_wrt54g-4001.jpg` localized | Preserved high concurrent user sizing, Router → Switch → Access Points topology, PoE Access Points, and hotels/corporates/SME experience; merged About Us controller-based per-user time/data/speed controls. |
| 9 | `/nas-network-attached-storage/` | `/nas-network-attached-storage/` | 100% Migrated | `wd_ss_1.jpg`, `banner4.jpg` localized | Preserved centralized multi-office data storage, S-HDD usage, configurable user roles/models, and continuous data mirroring redundancy. |
| 10 | `/office-peripheral/` | `/office-peripheral/` | Completed from Verified Assets & Site Copy | `ps406u_01.jpg` localized | Legacy page had only a heading and Contact link. Completed using verified homepage copy (`"Desktop & All in one AIO"`) and the homepage peripheral photo (`ps406u_01.jpg` sheet-fed document scanner) without fabricating OEM SKUs or unverified specs. |
| 11 | `/testimonials/` | `/testimonials/` | 100% Migrated & Transcribed | `Testimonial-scaled.jpg` optimized (5.67 MB → 221 KB WebP) | Transcribed the complete legible appreciation letter from **Foresight Vision Care Company (Private) Limited** dated **11th August, 2014** alongside the high-clarity local letter scan. |
| 12 | `/contact-us/` | `/contact-us/` | 100% Migrated | `Phone.png`, `Address-1.png` localized | Preserved phone (`9967435555`), email (`pratik@pragatient.in`), address (`209, 2nd Floor, City Centre Mall, S.V. Road, Goregaon West, Mumbai – 400062`), added Google Maps link, click-to-call/email, and upgraded enquiry form. |
| 13 | *(New)* | `/services/` | Newly Created | Uses all 8 localized service images | Added comprehensive All Services Overview page linking every solution category. |

---

## 2. Factual Integrity & Open Owner-Verification Items

No achievements, client counts, years in business, certifications, or ratings were invented. The following items are flagged for owner review prior to or during production cutover:

1. **WhatsApp Enquiry Number:** The only verified phone number on the legacy website is `+91 99674 35555`. WhatsApp links are conditionally rendered via `NEXT_PUBLIC_WHATSAPP_NUMBER` and left unset by default until the owner confirms WhatsApp Business/chat is active on `919967435555` (or provides a dedicated WhatsApp number).
2. **Office Peripheral Catalog Expansion:** The legacy `/office-peripheral/` page contained no product specifications beyond the homepage caption `"Desktop & All in one AIO"` and the document scanner photo (`ps406u_01.jpg`). If the owner wishes to list specific brands, models, printers, UPS systems, or workstation configurations, they can be added to `src/data/services.ts`.
3. **Additional Client Testimonials:** Only one testimonial letter (Foresight Vision Care Co. Pvt. Ltd., 11th August 2014, signed by Authorized Signatory whose handwritten first name is partially cursive) existed on the legacy site. Additional verified client reviews can be added upon owner approval.
4. **SMTP Email Delivery Credentials:** Real form delivery requires setting `SMTP_*` or `ENQUIRY_WEBHOOK_URL` environment variables on the hosting platform.
