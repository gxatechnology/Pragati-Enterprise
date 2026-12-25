export const SITE_CONFIG = {
  name: "Pragati Enterprises",
  tagline: "Manufacturer & Supplier of Electrical Hardware & Packaging Products",
  description:
    "Pragati Enterprises in Kanpur, Uttar Pradesh manufactures and supplies ceiling fan boxes, metal concealed boxes, GI/MS modular electrical boxes, junction boxes, PVC fittings, conduit bends, and industrial packaging products.",
  developerCredit: "GXA Technologies",
  logoPath: "/assets/logo/pragati-enterprises-logo.webp",
  logoPngPath: "/assets/logo/pragati-enterprises-logo.png",
  originalLogoBackupPath: "assets-review/originals/Logo.jpg",
  ogImage: "/assets/og/home-og-v36.jpg",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://pragati-enterprise-flax.vercel.app"),
  contact: {
    contactPerson: "Siddhartha Jain",
    gstin: "09BHSPG9446C1ZY",
    gstinNote:
      "GSTIN 09BHSPG9446C1ZY confirmed across matching TradeIndia & ExportersIndia directory listings (official GST portal / certificate confirmation pending).",
    establishmentDiscrepancyNote:
      "Directories list differing founding years (2007 on TradeIndia; 2016 on IndiaMART/ExportersIndia). No unverified establishment year or years-of-experience counter is displayed publicly pending owner confirmation.",
    phoneDisplay: "+91 80906 88880",
    phoneRaw: "8090688880",
    phoneHref: "tel:+918090688880",
    whatsappNumber: "918090688880",
    whatsappBaseUrl: "https://wa.me/918090688880",
    email: "siddharthajain606@gmail.com",
    emailHref: "mailto:siddharthajain606@gmail.com",
    address: {
      line1: "New Popular Dharm Kanta, I-13, Ispat Nagar",
      line2: "Saraimita",
      city: "Kanpur",
      state: "Uttar Pradesh",
      postalCode: "208020",
      country: "India",
      full: "New Popular Dharm Kanta, I-13, Ispat Nagar, Saraimita, Kanpur, Uttar Pradesh – 208020, India",
    },
    directoryAddress: {
      line1: "Plot No. 77/14, Halsey Road, Coolie Bazar",
      line2: "Near Fire Station",
      city: "Kanpur",
      state: "Uttar Pradesh",
      postalCode: "208001",
      country: "India",
      full: "Plot No. 77/14, Halsey Road, Coolie Bazar, Near Fire Station, Kanpur, Uttar Pradesh – 208001, India",
    },
    shortAddress: "Ispat Nagar, Saraimita, Kanpur – 208020",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(
        "Pragati Enterprises, New Popular Dharm Kanta, I-13, Ispat Nagar, Saraimita, Kanpur, Uttar Pradesh 208020, India"
      ),
    operatingHoursNote:
      "WhatsApp Business profile displays Open 24 Hours; physical factory/office hours are not yet verified on site. Please call +91 80906 88880 or send a WhatsApp message prior to visiting.",
  },
  businessCategory:
    "Manufacturer & Supplier of Electrical Hardware, Ceiling Fan Boxes, Concealed Boxes, Modular Boxes, Junction Boxes, Conduit Accessories and Packaging Products",
} as const;

export function buildWhatsAppEnquiryUrl(productName?: string, productUrl?: string): string {
  if (!productName) {
    const msg =
      "Hello Pragati Enterprises, I would like to know more about your products. Please share your catalogue and pricing details.";
    return `${SITE_CONFIG.contact.whatsappBaseUrl}?text=${encodeURIComponent(msg)}`;
  }

  const lines = [
    "Hello Pragati Enterprises,",
    `I am interested in ${productName}.`,
    "Please share the available specifications,",
    "quantity options and quotation.",
  ];

  // Omit temporary localhost preview URLs from customer-facing WhatsApp messages
  if (
    productUrl &&
    !/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i.test(productUrl)
  ) {
    lines.push("", `Product Link: ${productUrl}`);
  }

  return `${SITE_CONFIG.contact.whatsappBaseUrl}?text=${encodeURIComponent(lines.join("\n"))}`;
}
