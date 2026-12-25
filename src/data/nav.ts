import { buildWhatsAppEnquiryUrl, SITE_CONFIG } from "@/data/site";

export interface NavCategoryItem {
  slug: string;
  name: string;
  shortName: string;
  href: string;
  description: string;
}

export const NAV_CATEGORIES: NavCategoryItem[] = [
  {
    slug: "ceiling-fan-boxes",
    name: "Ceiling Fan Boxes",
    shortName: "Fan Boxes",
    href: "/products/?category=ceiling-fan-boxes",
    description: "Octagonal, Katora Round, Powder Coated & PVC fan boxes",
  },
  {
    slug: "metal-concealed-boxes",
    name: "Metal Concealed & Cunsheild Boxes",
    shortName: "Concealed Boxes",
    href: "/products/?category=metal-concealed-boxes",
    description: "Zinc, GI & MS Cunsheild concealed and ceiling boxes",
  },
  {
    slug: "electrical-junction-boxes",
    name: "Electrical & GI Junction Boxes",
    shortName: "GI Junction Boxes",
    href: "/products/?category=electrical-junction-boxes",
    description: "Silver GI cylindrical electrical junction boxes",
  },
  {
    slug: "modular-switch-boxes",
    name: "Modular Switch Boxes",
    shortName: "Modular Boxes",
    href: "/products/?category=modular-switch-boxes",
    description: "MS & GI Modular electrical switch boxes",
  },
  {
    slug: "pvc-electrical-boxes",
    name: "PVC Concealed & Ceiling Boxes",
    shortName: "PVC Boxes",
    href: "/products/?category=pvc-electrical-boxes",
    description: "White, ivory & multicolor PVC concealed and 4-way ceiling boxes",
  },
  {
    slug: "conduit-accessories",
    name: "Conduit Bends & Rings",
    shortName: "Conduit Fittings",
    href: "/products/?category=conduit-accessories",
    description: "PVC pipe bends / elbows and metal conduit junction rings",
  },
  {
    slug: "junction-box-covers",
    name: "Surface PVC Junction Boxes",
    shortName: "Surface Boxes",
    href: "/products/?category=junction-box-covers",
    description: "White & black PVC round surface junction boxes with lids",
  },
  {
    slug: "industrial-packaging",
    name: "Industrial Packaging Products",
    shortName: "Packaging Products",
    href: "/products/?category=industrial-packaging",
    description: "Transparent wrapping film rolls, brown BOPP & clear BOPP tapes",
  },
];

// Single source of truth derived strictly from SITE_CONFIG
export const CLIENT_CONTACT = {
  contactPerson: SITE_CONFIG.contact.contactPerson,
  phoneDisplay: SITE_CONFIG.contact.phoneDisplay,
  phoneHref: SITE_CONFIG.contact.phoneHref,
  whatsappBase: SITE_CONFIG.contact.whatsappBaseUrl,
  whatsappHref: buildWhatsAppEnquiryUrl(),
  email: SITE_CONFIG.contact.email,
  emailHref: SITE_CONFIG.contact.emailHref,
  shortAddress: SITE_CONFIG.contact.shortAddress,
  googleMapsUrl: SITE_CONFIG.contact.googleMapsUrl,
};

export const HERO_PRODUCT_SHOWCASE = [
  {
    id: "octagonal-fan",
    tabLabel: "Octagonal Fan Box",
    categoryLabel: "Ceiling Fan Boxes",
    title: "Octagonal Ceiling Fan Box",
    subtitle: "Golden metal octagonal fan box fitted with circular ceiling flange, support rod, and side conduit knockouts.",
    image: "/assets/products/ceiling-fan-boxes/golden-octagonal-fan-box/golden-octagonal-fan-box-01-01.webp",
    imageAlt: "Octagonal Ceiling Fan Box with circular flange and internal support rod",
    href: "/products/octagonal-ceiling-fan-box/",
  },
  {
    id: "pvc-fan",
    tabLabel: "PVC Fan Box",
    categoryLabel: "Ceiling Fan Boxes",
    title: "PVC Fan Box (With Metal Hook & Rod)",
    subtitle: "Molded matte-black PVC octagonal fan box paired with internal central U-hook and through-rod.",
    image: "/assets/products/ceiling-fan-boxes/black-metal-fan-box/black-metal-fan-box-03-01.webp",
    imageAlt: "Black molded PVC Fan Box with metal suspension hook and rod",
    href: "/products/pvc-fan-box/",
  },
  {
    id: "silver-concealed",
    tabLabel: "Concealed Boxes",
    categoryLabel: "Metal Concealed & Cunsheild Boxes",
    title: "Octagonal Concealed Box (GI & Coated)",
    subtitle: "Deep galvanized and color-coated octagonal concealed boxes with top screw collars and side knockouts.",
    image: "/assets/products/concealed-boxes/silver-concealed-box/silver-concealed-box-08-01.webp",
    imageAlt: "Silver GI octagonal metal concealed box",
    href: "/products/silver-concealed-box/",
  },
  {
    id: "modular-switch",
    tabLabel: "Modular Boxes",
    categoryLabel: "Modular Switch Boxes",
    title: "GI / MS Modular Electrical Switch Box",
    subtitle: "Concealed rectangular modular switch boxes with multi-size knockouts and corner mounting ears.",
    image: "/assets/products/modular-switch-boxes/metal-modular-switch-box/metal-modular-switch-box-10-01.webp",
    imageAlt: "Galvanized rectangular GI/MS modular electrical switch box",
    href: "/products/ms-modular-electrical-box/",
  },
  {
    id: "packaging-products",
    tabLabel: "Packaging",
    categoryLabel: "Industrial Packaging Products",
    title: "Wrapping Film & BOPP Packing Tapes",
    subtitle: "Transparent wrapping film rolls, brown BOPP packing tape sleeves, and clear BOPP packing tape.",
    image: "/assets/products/industrial-packaging/wrapping-film/wrapping-film-01.webp",
    imageAlt: "Transparent wrapping film roll on cardboard core",
    href: "/products/?category=industrial-packaging",
  },
] as const;

export const ENQUIRY_PRODUCT_OPTIONS: { category: string; products: string[] }[] = [
  {
    category: "Ceiling Fan Boxes",
    products: [
      "Octagonal Ceiling Fan Box",
      "Heavy Duty Fan Box with Support Rod",
      "PVC Fan Box (Black Octagonal)",
      "Concealed Ceiling Fan Box",
      "Mild Steel Katora Fan Box (Round Fan Box)",
      "Powder Coated Octagonal Metal Fan Box",
    ],
  },
  {
    category: "Metal Concealed & Cunsheild Boxes",
    products: [
      "Zinc Concealed Box (Golden Cunsheild Box)",
      "Golden Deep Concealed Box (Cunsheild Box)",
      "Octagonal Concealed Box (GI & Coated Series)",
      "Metal Concealed & Ceiling Box (Golden Round)",
    ],
  },
  {
    category: "Electrical & GI Junction Boxes",
    products: ["GI Electrical Junction & Concealed Box (Silver)"],
  },
  {
    category: "Modular Switch Boxes",
    products: ["GI / MS Modular Electrical Switch Box"],
  },
  {
    category: "PVC Concealed & Ceiling Boxes",
    products: [
      "PVC Concealed Box (White & Ivory)",
      "PVC Ceiling & 4-Way Surface Junction Boxes (Multicolor)",
    ],
  },
  {
    category: "Conduit Bends & Rings",
    products: [
      "Round Metal Conduit Junction Ring",
      "PVC Pipe Bend (Conduit Elbow)",
    ],
  },
  {
    category: "Surface PVC Junction Boxes",
    products: [
      "White PVC Surface Junction Boxes with Lid",
      "Black PVC Round Junction Box with Cover",
    ],
  },
  {
    category: "Industrial Packaging Products",
    products: [
      "Transparent Wrapping Film Roll",
      "Brown BOPP Packing Tape",
      "Transparent BOPP Packing Tape",
    ],
  },
];
