import { buildWhatsAppEnquiryUrl } from "@/data/site";

export interface ProductVideo {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  posterUrl: string;
  originalFilename: string;
  relatedProductSlug?: string;
}

export interface ProductImageItem {
  src: string;
  alt: string;
  caption: string;
}

export type VerificationStatus =
  | "CONFIRMED MATCH"
  | "PROBABLE MATCH - NEEDS VERIFICATION"
  | "CLIENT SUPPLIED - NO MARKETPLACE MATCH"
  | "DUPLICATE PRODUCT"
  | "UNVERIFIED SPECIFICATION";

export interface ProductItem {
  id: string;
  name: string;
  originalMarketplaceName: string;
  slug: string;
  categorySlug: string;
  categoryName: string;
  aliases: string[];
  shortDescription: string;
  detailedDescription: string;
  material?: string;
  shape: string;
  finish?: string;
  availableSizes?: string;
  weight?: string;
  variants?: string[];
  applications: string[];
  features: string[];
  mainImage: string | null;
  mainImageAlt: string;
  gallery: ProductImageItem[];
  originalPhotoRef: string;
  sourcePlatform: string;
  sourceUrl: string;
  verificationStatus: VerificationStatus;
  confidenceLevel: "High" | "Medium" | "Low";
  unresolvedSpecs?: string;
  relatedProductIds: string[];
  videoIds?: string[];
  whatsappMessage: string;
  seoTitle: string;
  seoDescription: string;
  sourceFolders: string[];
  featured?: boolean;
}

export const PRODUCT_VIDEOS: ProductVideo[] = [
  {
    id: "VID-01",
    title: "White Coated Modular Electrical Switch Box",
    description:
      "Close-up inspection showing rectangular flush body, side conduit knockouts, and internal corner mounting lugs.",
    videoUrl: "/assets/videos/products/white-modular-switch-box-demo.mp4",
    posterUrl: "/assets/videos/products/white-modular-switch-box-demo-poster.webp",
    originalFilename: "WhatsApp Video 2026-12-24 at 12.07.35 PM.mp4",
    relatedProductSlug: "ms-modular-electrical-box",
  },
  {
    id: "VID-02",
    title: "White Coated Octagonal Concealed Box",
    description:
      "360-degree view of a white powder-coated octagonal concealed box with circular ceiling collar and dual screws.",
    videoUrl: "/assets/videos/products/white-octagonal-concealed-box-demo.mp4",
    posterUrl: "/assets/videos/products/white-octagonal-concealed-box-demo-poster.webp",
    originalFilename: "WhatsApp Video 2026-12-24 at 12.07.37 PM.mp4",
    relatedProductSlug: "silver-concealed-box",
  },
  {
    id: "VID-03",
    title: "Golden Octagonal Concealed Box (Cunsheild)",
    description:
      "Inspection of a deep golden octagonal concealed box showing circular rim screws and pre-punched side knockouts.",
    videoUrl: "/assets/videos/products/golden-octagonal-concealed-box-demo.mp4",
    posterUrl: "/assets/videos/products/golden-octagonal-concealed-box-demo-poster.webp",
    originalFilename: "WhatsApp Video 2026-12-24 at 12.07.39 PM.mp4",
    relatedProductSlug: "golden-deep-concealed-box",
  },
  {
    id: "VID-04",
    title: "Blue Coated Octagonal Concealed Box",
    description:
      "Close inspection of a blue-coated octagonal concealed box with top screw collar and side conduit knockouts.",
    videoUrl: "/assets/videos/products/blue-octagonal-concealed-box-demo.mp4",
    posterUrl: "/assets/videos/products/blue-octagonal-concealed-box-demo-poster.webp",
    originalFilename: "WhatsApp Video 2026-12-24 at 12.07.39 PM (1).mp4",
    relatedProductSlug: "silver-concealed-box",
  },
  {
    id: "VID-05",
    title: "Black Coated Octagonal Concealed Box",
    description:
      "Close inspection of a matte black coated octagonal concealed box with dual top mounting screws and side knockouts.",
    videoUrl: "/assets/videos/products/black-octagonal-concealed-box-demo.mp4",
    posterUrl: "/assets/videos/products/black-octagonal-concealed-box-demo-poster.webp",
    originalFilename: "WhatsApp Video 2026-12-24 at 12.07.39 PM (2).mp4",
    relatedProductSlug: "silver-concealed-box",
  },
  {
    id: "VID-06",
    title: "Fan Box with Straight Steel Support Rod",
    description:
      "Inspection footage showing golden octagonal fan box body paired with straight ribbed steel suspension bar.",
    videoUrl: "/assets/videos/products/golden-fan-box-support-rod-demo.mp4",
    posterUrl: "/assets/videos/products/golden-fan-box-support-rod-demo-poster.webp",
    originalFilename: "WhatsApp Video 2026-12-24 at 12.07.40 PM.mp4",
    relatedProductSlug: "heavy-duty-fan-box-support-rod",
  },
];

function fourViews(basePath: string, prefix: string, productName: string): ProductImageItem[] {
  return [
    {
      src: `${basePath}/${prefix}-01.webp`,
      alt: `${productName} — primary product view`,
      caption: "Primary View",
    },
    {
      src: `${basePath}/${prefix}-02.webp`,
      alt: `${productName} — angled view`,
      caption: "Angled View",
    },
    {
      src: `${basePath}/${prefix}-03.webp`,
      alt: `${productName} — alternative angle`,
      caption: "Alternative Angle",
    },
    {
      src: `${basePath}/${prefix}-04.webp`,
      alt: `${productName} — detail inspection view`,
      caption: "Detail View",
    },
  ];
}

export const PRODUCTS: ProductItem[] = [
  // ================= CEILING FAN BOXES =================
  {
    id: "PE-FB-001",
    name: "Octagonal Ceiling Fan Box",
    originalMarketplaceName: "Octagonal Fan Box / Hexagon Heavy Fan Box",
    slug: "octagonal-ceiling-fan-box",
    categorySlug: "ceiling-fan-boxes",
    categoryName: "Ceiling Fan Boxes",
    aliases: ["Octagonal Fan Box", "Golden Fan Box", "Fanbox", "Hexagon Heavy Fan Box"],
    shortDescription:
      "Octagonal sheet-metal ceiling fan box featuring a circular mounting collar, internal curved suspension rod, and side conduit knockouts.",
    detailedDescription:
      "Manufactured and supplied by Pragati Enterprises for RCC slab and concrete ceiling fan installations. The octagonal metal shell includes a top circular collar lip, punched conduit entries on side facets, and an internal curved steel suspension bar extending out of the side walls for firm anchoring during slab casting.",
    material: "Sheet Metal (Golden Finish)",
    shape: "Octagonal with Circular Collar",
    finish: "Golden Metal Finish",
    variants: ["Octagonal Box with Curved Rod"],
    applications: [
      "RCC concrete slab ceiling fan installation",
      "Residential, commercial & apartment ceiling wiring points",
    ],
    features: [
      "Octagonal multi-facet body with punched side conduit entries",
      "Internal curved steel support rod extending across box walls",
      "Circular ceiling collar rim for neat flush concrete finish",
    ],
    mainImage:
      "/assets/products/ceiling-fan-boxes/golden-octagonal-fan-box/golden-octagonal-fan-box-01-01.webp",
    mainImageAlt: "Octagonal Ceiling Fan Box in golden finish with support rod",
    gallery: fourViews(
      "/assets/products/ceiling-fan-boxes/golden-octagonal-fan-box",
      "golden-octagonal-fan-box-01",
      "Octagonal Ceiling Fan Box"
    ),
    originalPhotoRef: "WhatsApp Image 2026-12-24 at 12.06.59 PM (1).jpeg (Folder 01)",
    sourcePlatform: "ExportersIndia",
    sourceUrl:
      "https://www.exportersindia.com/pragati-enterprises/electrical-conduit-fitting.htm",
    verificationStatus: "CONFIRMED MATCH",
    confidenceLevel: "High",
    unresolvedSpecs: "Gauge thickness, exact diameter, and weight variants (320g/450g) to be confirmed per order.",
    relatedProductIds: ["PE-FB-002", "PE-FB-004", "PE-FB-005"],
    whatsappMessage:
      "Hello Pragati Enterprises, I am interested in Octagonal Ceiling Fan Box.",
    seoTitle: "Octagonal Ceiling Fan Box in Kanpur | Pragati Enterprises",
    seoDescription:
      "Octagonal Ceiling Fan Boxes for RCC slab mounting from Pragati Enterprises, Ispat Nagar, Kanpur.",
    sourceFolders: ["01"],
    featured: true,
  },
  {
    id: "PE-FB-002",
    name: "Heavy Duty Fan Box with Support Rod",
    originalMarketplaceName: "Fan Box With Hook / Medium and Heavy Fan Box",
    slug: "heavy-duty-fan-box-support-rod",
    categorySlug: "ceiling-fan-boxes",
    categoryName: "Ceiling Fan Boxes",
    aliases: ["Fan Box With Hook", "Heavy Fan Box", "Medium and Heavy Fan Box"],
    shortDescription:
      "Octagonal golden metal fan box fitted with corner screw lugs and a straight ribbed steel suspension rod.",
    detailedDescription:
      "Octagonal golden finish metal ceiling fan box engineered with a straight textured steel TMT-style rod passing straight through the enclosure, dual internal mounting lug screws, and punched conduit knockouts along the side walls.",
    material: "Metal Body with Ribbed Steel Rod",
    shape: "Octagonal",
    finish: "Golden Metal Finish",
    variants: ["Octagonal Box with Straight Ribbed Rod"],
    applications: [
      "Overhead ceiling fan suspension in poured concrete slabs",
      "Contractor bulk electrical conduit distribution points",
    ],
    features: [
      "Through-body straight ribbed steel suspension bar",
      "Dual internal screw mounting tabs on opposite facets",
      "Multiple circular and oval conduit knockouts",
    ],
    mainImage:
      "/assets/products/ceiling-fan-boxes/golden-fan-box-support-rod/golden-fan-box-support-rod-02-01.webp",
    mainImageAlt: "Heavy Duty Octagonal Fan Box with straight ribbed steel support rod",
    gallery: fourViews(
      "/assets/products/ceiling-fan-boxes/golden-fan-box-support-rod",
      "golden-fan-box-support-rod-02",
      "Heavy Duty Fan Box with Support Rod"
    ),
    originalPhotoRef: "WhatsApp Image 2026-12-24 at 12.06.59 PM.jpeg (Folder 02)",
    sourcePlatform: "ExportersIndia / WhatsApp Catalogue",
    sourceUrl:
      "https://www.exportersindia.com/pragati-enterprises/electrical-conduit-fitting.htm",
    verificationStatus: "CONFIRMED MATCH",
    confidenceLevel: "High",
    unresolvedSpecs: "Metal sheet gauge, weight grade, and exact depth to be confirmed on quote.",
    relatedProductIds: ["PE-FB-001", "PE-FB-004", "PE-FB-006"],
    videoIds: ["VID-06"],
    whatsappMessage:
      "Hello Pragati Enterprises, I am interested in Heavy Duty Fan Box with Support Rod.",
    seoTitle: "Fan Box With Support Rod in Kanpur | Pragati Enterprises",
    seoDescription:
      "Heavy Duty Octagonal Ceiling Fan Box with ribbed support rod from Pragati Enterprises, Kanpur.",
    sourceFolders: ["02"],
    featured: true,
  },
  {
    id: "PE-FB-003",
    name: "PVC Fan Box (Black Octagonal with Metal Rod & Hook)",
    originalMarketplaceName: "PVC Fan Box",
    slug: "pvc-fan-box",
    categorySlug: "ceiling-fan-boxes",
    categoryName: "Ceiling Fan Boxes",
    aliases: ["PVC Fan Box", "Plastic Fan Box", "Black Octagonal PVC Fan Box"],
    shortDescription:
      "Molded black PVC octagonal fan box equipped with concentric molded conduit knockouts, internal metal U-hook, and straight steel rod.",
    detailedDescription:
      "Identified directly from original inspection photography showing molded black polymer octagonal walls, stepped molded circular knockout grilles, and an integrated metal central U-hook secured to a straight steel rod. Offers corrosion-resistant plastic housing paired with metal fan suspension support.",
    material: "Molded Black PVC Housing with Metal Rod & U-Hook",
    shape: "Octagonal",
    finish: "Matte Black PVC",
    variants: ["Black PVC Octagonal with Central U-Hook"],
    applications: [
      "Concealed ceiling fan points where rust-resistant PVC housing is preferred",
      "Residential and damp-area electrical installations",
    ],
    features: [
      "Corrosion-free molded black PVC octagonal enclosure",
      "Integrated metal U-hook and through-rod fan hanger",
      "Stepped concentric conduit entry grilles around walls and base",
    ],
    mainImage:
      "/assets/products/ceiling-fan-boxes/black-metal-fan-box/black-metal-fan-box-03-01.webp",
    mainImageAlt: "Black molded PVC Octagonal Fan Box with central metal U-hook and straight rod",
    gallery: fourViews(
      "/assets/products/ceiling-fan-boxes/black-metal-fan-box",
      "black-metal-fan-box-03",
      "PVC Fan Box"
    ),
    originalPhotoRef: "WhatsApp Image 2026-12-24 at 12.07.00 PM (1).jpeg (Folder 03)",
    sourcePlatform: "ExportersIndia",
    sourceUrl: "https://www.exportersindia.com/pragati-enterprises/plastic-boxes.htm",
    verificationStatus: "CONFIRMED MATCH",
    confidenceLevel: "High",
    unresolvedSpecs: "Exact rod diameter, PVC grade, and piece weight unverified; confirm on enquiry.",
    relatedProductIds: ["PE-FB-006", "PE-PV-001", "PE-PV-002"],
    whatsappMessage:
      "Hello Pragati Enterprises, I am interested in PVC Fan Box (Black Octagonal).",
    seoTitle: "PVC Fan Box (Black Octagonal) in Kanpur | Pragati Enterprises",
    seoDescription:
      "Molded black PVC Fan Box with internal metal hook and rod from Pragati Enterprises, Kanpur.",
    sourceFolders: ["03"],
    featured: true,
  },
  {
    id: "PE-FB-004",
    name: "Concealed Ceiling Fan Box",
    originalMarketplaceName: "Concealed Fan Box / Mild Steel Fan Box",
    slug: "concealed-ceiling-fan-box",
    categorySlug: "ceiling-fan-boxes",
    categoryName: "Ceiling Fan Boxes",
    aliases: ["Concealed Fan Box", "Mild Steel Fan Box", "Golden Ceiling Fan Box"],
    shortDescription:
      "Deep octagonal golden metal concealed fan box with bent ear mounting lugs, punched conduit knockouts, and curved ribbed steel bar.",
    detailedDescription:
      "Recessed octagonal metal fan box designed with folded ear lugs for cover fixing, oval/round side conduit entries, and an arched ribbed steel rod passing diagonally across the interior.",
    material: "Metal Body with Curved Ribbed Steel Rod",
    shape: "Octagonal",
    finish: "Golden Metal Finish",
    variants: ["Deep Octagonal Concealed Fan Box"],
    applications: [
      "Concealed ceiling fan & wiring junction boxes in concrete slabs",
      "Residential and multi-storey building projects",
    ],
    features: [
      "Eight-sided deep metal frame with folded mounting ear lugs",
      "Arched ribbed steel suspension rod anchored through sidewalls",
      "Punched oval conduit entry apertures",
    ],
    mainImage:
      "/assets/products/ceiling-fan-boxes/golden-ceiling-fan-box/golden-ceiling-fan-box-04-01.webp",
    mainImageAlt: "Concealed Ceiling Fan Box in golden metal finish with arched ribbed bar",
    gallery: fourViews(
      "/assets/products/ceiling-fan-boxes/golden-ceiling-fan-box",
      "golden-ceiling-fan-box-04",
      "Concealed Ceiling Fan Box"
    ),
    originalPhotoRef: "WhatsApp Image 2026-12-24 at 12.07.00 PM.jpeg (Folder 04)",
    sourcePlatform: "ExportersIndia / TradeIndia",
    sourceUrl:
      "https://www.exportersindia.com/pragati-enterprises/electrical-conduit-fitting.htm",
    verificationStatus: "CONFIRMED MATCH",
    confidenceLevel: "High",
    unresolvedSpecs: "Sheet thickness and weight variants confirmed directly during quotation.",
    relatedProductIds: ["PE-FB-001", "PE-FB-002", "PE-FB-005"],
    whatsappMessage:
      "Hello Pragati Enterprises, I am interested in Concealed Ceiling Fan Box.",
    seoTitle: "Concealed Ceiling Fan Box in Kanpur | Pragati Enterprises",
    seoDescription:
      "Deep Octagonal Concealed Ceiling Fan Box from Pragati Enterprises, Ispat Nagar, Kanpur.",
    sourceFolders: ["04"],
    featured: true,
  },
  {
    id: "PE-FB-005",
    name: "Mild Steel Katora Fan Box (Round Fan Box)",
    originalMarketplaceName: "Mild Steel Katora Fan Box / Round Fan Box / Light Round Fanbox",
    slug: "mild-steel-katora-fan-box",
    categorySlug: "ceiling-fan-boxes",
    categoryName: "Ceiling Fan Boxes",
    aliases: ["Mild Steel Katora Fan Box", "Round Fan Box", "Katora Fanbox", "Light Round Fanbox"],
    shortDescription:
      "Circular drum-style golden mild steel 'Katora' ceiling fan box consolidated with outer base views and inner diagonal ribbed rod views (8 photos).",
    detailedDescription:
      "Traditional round Katora ceiling fan box crafted with a circular sheet-metal drum shell, flat base plate, rolled mouth rim, punched oval side entries, and a diagonal ribbed suspension rod. Consolidates matching multi-angle source photos (Folders 09 and 12) into a single complete 8-view gallery.",
    material: "Mild Steel Sheet with Ribbed Rod",
    shape: "Round (Katora)",
    finish: "Golden Iridescent Metal Finish",
    variants: ["Round Drum (Katora) Style — Outer & Inner Views Confirmed"],
    applications: [
      "Circular RCC ceiling fan box installations",
      "Heavy & light ceiling conduit junction hubs",
    ],
    features: [
      "One-piece round metal shell with rolled rim",
      "Diagonal ribbed steel mounting bar protruding cleanly outside walls",
      "Multiple oval/round sidewall conduit apertures",
    ],
    mainImage:
      "/assets/products/ceiling-fan-boxes/round-golden-ceiling-fan-box/round-golden-ceiling-fan-box-12-01.webp",
    mainImageAlt: "Mild Steel Katora Round Fan Box showing inner ribbed rod and side conduit holes",
    gallery: [
      {
        src: "/assets/products/ceiling-fan-boxes/round-golden-ceiling-fan-box/round-golden-ceiling-fan-box-12-01.webp",
        alt: "Mild Steel Katora Round Fan Box inner view showing diagonal ribbed suspension rod",
        caption: "Inner View 1",
      },
      {
        src: "/assets/products/ceiling-fan-boxes/round-golden-ceiling-fan-box/round-golden-ceiling-fan-box-09-01.webp",
        alt: "Mild Steel Katora Round Fan Box outer base view with side protruding rod ends",
        caption: "Outer Base View 1",
      },
      {
        src: "/assets/products/ceiling-fan-boxes/round-golden-ceiling-fan-box/round-golden-ceiling-fan-box-12-02.webp",
        alt: "Round Katora Fan Box angled interior angle",
        caption: "Inner View 2",
      },
      {
        src: "/assets/products/ceiling-fan-boxes/round-golden-ceiling-fan-box/round-golden-ceiling-fan-box-09-02.webp",
        alt: "Round Katora Fan Box angled outer base view",
        caption: "Outer Base View 2",
      },
      {
        src: "/assets/products/ceiling-fan-boxes/round-golden-ceiling-fan-box/round-golden-ceiling-fan-box-12-03.webp",
        alt: "Round Katora Fan Box top-down inner inspection",
        caption: "Inner View 3",
      },
      {
        src: "/assets/products/ceiling-fan-boxes/round-golden-ceiling-fan-box/round-golden-ceiling-fan-box-09-03.webp",
        alt: "Round Katora Fan Box outer profile showing oval knockouts",
        caption: "Outer Base View 3",
      },
      {
        src: "/assets/products/ceiling-fan-boxes/round-golden-ceiling-fan-box/round-golden-ceiling-fan-box-12-04.webp",
        alt: "Round Katora Fan Box alternative interior angle",
        caption: "Inner View 4",
      },
      {
        src: "/assets/products/ceiling-fan-boxes/round-golden-ceiling-fan-box/round-golden-ceiling-fan-box-09-04.webp",
        alt: "Round Katora Fan Box alternative outer base angle",
        caption: "Outer Base View 4",
      },
    ],
    originalPhotoRef:
      "WhatsApp Image 2026-12-24 at 12.07.37 PM (1).jpeg (Folder 09) + 12.07.38 PM.jpeg (Folder 12)",
    sourcePlatform: "ExportersIndia / TradeIndia",
    sourceUrl:
      "https://www.exportersindia.com/pragati-enterprises/electrical-conduit-fitting.htm",
    verificationStatus: "CONFIRMED MATCH",
    confidenceLevel: "High",
    unresolvedSpecs: "Exact outer diameter, depth (approx. 3-inch listed on directory), and weight to be verified.",
    relatedProductIds: ["PE-FB-001", "PE-FB-004", "PE-CB-004"],
    whatsappMessage:
      "Hello Pragati Enterprises, I am interested in Mild Steel Katora Fan Box (Round Fan Box).",
    seoTitle: "Mild Steel Katora Round Fan Box in Kanpur | Pragati Enterprises",
    seoDescription:
      "Round Mild Steel Katora Ceiling Fan Box from Pragati Enterprises, Kanpur.",
    sourceFolders: ["09", "12"],
    featured: true,
  },
  {
    id: "PE-FB-006",
    name: "Powder Coated Octagonal Metal Fan Box (Black)",
    originalMarketplaceName: "Powder Coating Fan Box / Power Coated Iron Fan Box",
    slug: "powder-coated-fan-box",
    categorySlug: "ceiling-fan-boxes",
    categoryName: "Ceiling Fan Boxes",
    aliases: ["Powder Coating Fan Box", "Powder Coated Metal Fan Box", "Black Metal Fan Box"],
    shortDescription:
      "Matte black powder-coated sheet-metal octagonal fan box with internal bent ribbed steel bar, folded screw lugs, and punched side holes.",
    detailedDescription:
      "Confirmed from high-resolution hand-held photography showing folded octagonal sheet-metal walls, welded seam construction, opposite screw-ear tabs, circular/oval side knockouts, and an arched black ribbed steel support rod.",
    material: "Powder Coated Mild Steel / Iron",
    shape: "Octagonal",
    finish: "Black Powder Coated",
    variants: ["Black Coated Sheet Metal with Arched Ribbed Rod"],
    applications: [
      "Concealed concrete slab fan points requiring anti-corrosion black coating",
      "Commercial and multi-unit electrical projects",
    ],
    features: [
      "Folded octagonal sheet-metal housing finished in matte black powder coat",
      "Internal arched black ribbed steel rod anchored across opposite sides",
      "Dual internal screw-tab ears with rolled mouth edge",
    ],
    mainImage:
      "/assets/products/ceiling-fan-boxes/black-octagonal-fan-box/black-octagonal-fan-box-14-01.webp",
    mainImageAlt: "Powder Coated Black Octagonal Metal Fan Box with ribbed support bar",
    gallery: fourViews(
      "/assets/products/ceiling-fan-boxes/black-octagonal-fan-box",
      "black-octagonal-fan-box-14",
      "Powder Coated Octagonal Metal Fan Box"
    ),
    originalPhotoRef: "WhatsApp Image 2026-12-24 at 12.07.41 PM (1).jpeg (Folder 14)",
    sourcePlatform: "ExportersIndia",
    sourceUrl: "https://www.exportersindia.com/pragati-enterprises/cartons-boxes.htm",
    verificationStatus: "CONFIRMED MATCH",
    confidenceLevel: "High",
    unresolvedSpecs: "Exact sheet gauge and weight variant confirmed directly with supplier.",
    relatedProductIds: ["PE-FB-003", "PE-FB-004", "PE-JC-002"],
    whatsappMessage:
      "Hello Pragati Enterprises, I am interested in Powder Coated Octagonal Metal Fan Box (Black).",
    seoTitle: "Powder Coated Black Metal Fan Box in Kanpur | Pragati Enterprises",
    seoDescription:
      "Powder Coated Black Octagonal Metal Fan Box from Pragati Enterprises, Kanpur.",
    sourceFolders: ["14"],
  },

  // ================= METAL CONCEALED & CUNSHEILD BOXES =================
  {
    id: "PE-CB-001",
    name: "Zinc Concealed Box (Golden Cunsheild Box)",
    originalMarketplaceName: "Zinc Concealed Box / Cunsheild Box / Golden Cunsheild",
    slug: "zinc-concealed-box",
    categorySlug: "metal-concealed-boxes",
    categoryName: "Metal Concealed & Cunsheild Boxes",
    aliases: ["Golden Cunsheild", "Zinc Concealed Box", "Cunsheild Box", "Golden Round Concealed Box"],
    shortDescription:
      "Deep cylindrical golden-finish concealed light/junction cup ('Cunsheild Box') with rolled base collar and dual circular conduit holes (consolidated 8-photo gallery).",
    detailedDescription:
      "Consolidates single-unit studio views (Folder 06) and bulk wholesale stock views (Folder 11 — previously titled 'Fan Box 11') depicting the exact same cylindrical deep golden metal cup box with rolled bottom lip, twin opposite round conduit apertures, and rim pin/screw holes.",
    material: "Golden-Finish Coated Metal",
    shape: "Round Deep Cup",
    finish: "Golden Iridescent Finish",
    variants: ["Single Unit & Bulk Trade Stock Views Confirmed"],
    applications: [
      "Concealed recessed spot lights and ceiling downlight housings",
      "Bulk contractor and electrical distributor supply",
    ],
    features: [
      "Seamless deep round metal wall with crimped bottom base ring",
      "Two large opposite circular conduit entry holes plus top rim holes",
      "Stackable deep cylindrical cup design for wholesale bulk packing",
    ],
    mainImage:
      "/assets/products/concealed-boxes/golden-round-concealed-box/golden-round-concealed-box-06-01.webp",
    mainImageAlt: "Zinc Concealed Box (Golden Cunsheild Box) cylindrical cup with side holes",
    gallery: [
      {
        src: "/assets/products/concealed-boxes/golden-round-concealed-box/golden-round-concealed-box-06-01.webp",
        alt: "Single Zinc Concealed Box side profile showing round conduit hole",
        caption: "Single Unit View 1",
      },
      {
        src: "/assets/products/concealed-boxes/golden-concealed-boxes-bulk/golden-concealed-boxes-bulk-11-01.webp",
        alt: "Bulk stacks of Golden Zinc Concealed Boxes (Cunsheild)",
        caption: "Bulk Stock View 1",
      },
      {
        src: "/assets/products/concealed-boxes/golden-round-concealed-box/golden-round-concealed-box-06-02.webp",
        alt: "Single Zinc Concealed Box angled studio view",
        caption: "Single Unit View 2",
      },
      {
        src: "/assets/products/concealed-boxes/golden-concealed-boxes-bulk/golden-concealed-boxes-bulk-11-02.webp",
        alt: "Wholesale stacked golden Cunsheild concealed boxes",
        caption: "Bulk Stock View 2",
      },
      {
        src: "/assets/products/concealed-boxes/golden-round-concealed-box/golden-round-concealed-box-06-03.webp",
        alt: "Single Zinc Concealed Box top-angled view",
        caption: "Single Unit View 3",
      },
      {
        src: "/assets/products/concealed-boxes/golden-concealed-boxes-bulk/golden-concealed-boxes-bulk-11-03.webp",
        alt: "Stacked golden concealed cups showing uniform holes and bottom rims",
        caption: "Bulk Stock View 3",
      },
      {
        src: "/assets/products/concealed-boxes/golden-round-concealed-box/golden-round-concealed-box-06-04.webp",
        alt: "Single Zinc Concealed Box alternative angle",
        caption: "Single Unit View 4",
      },
      {
        src: "/assets/products/concealed-boxes/golden-concealed-boxes-bulk/golden-concealed-boxes-bulk-11-04.webp",
        alt: "Bulk supply assortment of golden concealed boxes",
        caption: "Bulk Stock View 4",
      },
    ],
    originalPhotoRef:
      "WhatsApp Image 2026-12-24 at 12.07.01 PM.jpeg (Folder 06) + 12.07.38 PM (1).jpeg (Folder 11)",
    sourcePlatform: "ExportersIndia / TradeIndia / WhatsApp",
    sourceUrl: "https://www.exportersindia.com/pragati-enterprises/containers.htm",
    verificationStatus: "CONFIRMED MATCH",
    confidenceLevel: "High",
    unresolvedSpecs: "Diameter, depth, and metal gauge to be confirmed by owner on enquiry.",
    relatedProductIds: ["PE-CB-002", "PE-CB-003", "PE-CB-004"],
    whatsappMessage:
      "Hello Pragati Enterprises, I am interested in Zinc Concealed Box (Golden Cunsheild Box).",
    seoTitle: "Zinc Concealed Box (Golden Cunsheild) in Kanpur | Pragati Enterprises",
    seoDescription:
      "Golden Zinc Concealed Box / Cunsheild Box in bulk quantities from Pragati Enterprises, Kanpur.",
    sourceFolders: ["06", "11"],
    featured: true,
  },
  {
    id: "PE-CB-002",
    name: "Golden Deep Concealed Box (Cunsheild Box)",
    originalMarketplaceName: "Deep Junction Box / Cunsheild Box",
    slug: "golden-deep-concealed-box",
    categorySlug: "metal-concealed-boxes",
    categoryName: "Metal Concealed & Cunsheild Boxes",
    aliases: ["Golden Deep Concealed Box", "Deep Junction Box", "Cunsheild Spot Light Box"],
    shortDescription:
      "Deep octagonal/round-collared golden metal concealed box with top screw collar and punched side knockouts.",
    detailedDescription:
      "Verified using original client video footage (VID-03). Features an octagonal metal shell paired with a circular top rim flange and fixing screws for flush spot-light or junction installations. AI stills from Folder 07 were excluded due to a background workbench rod artifact.",
    material: "Golden-Finish Metal",
    shape: "Octagonal with Circular Collar",
    finish: "Golden Metal Finish",
    variants: ["Deep Octagonal Concealed Cup"],
    applications: [
      "Concealed ceiling spot-light and deep junction wiring points",
      "False ceiling & concrete slab recessed boxes",
    ],
    features: [
      "Pre-punched circular knockouts across octagonal walls",
      "Top circular collar flange with dual mounting screws",
      "Verified directly via muted client demonstration video (VID-03)",
    ],
    mainImage:
      "/assets/products/concealed-boxes/golden-deep-concealed-box/golden-deep-concealed-box-video-still.webp",
    mainImageAlt: "Golden Deep Concealed Box verified still frame from inspection video",
    gallery: [
      {
        src: "/assets/products/concealed-boxes/golden-deep-concealed-box/golden-deep-concealed-box-video-still.webp",
        alt: "Verified inspection still of Golden Deep Concealed Box showing circular rim and side knockouts",
        caption: "Verified Video Frame (AI Stills Excluded)",
      },
    ],
    originalPhotoRef:
      "WhatsApp Video 2026-12-24 at 12.07.39 PM.mp4 (Folder 07 AI stills excluded)",
    sourcePlatform: "TradeIndia / Client Video",
    sourceUrl: "https://www.tradeindia.com/products/cunsheild-c4903171.html",
    verificationStatus: "PROBABLE MATCH - NEEDS VERIFICATION",
    confidenceLevel: "Medium",
    unresolvedSpecs: "Original photo ref showed '140gms@18'; confirm active weight & unit rate with owner before quoting.",
    relatedProductIds: ["PE-CB-001", "PE-CB-003", "PE-CB-004"],
    videoIds: ["VID-03"],
    whatsappMessage:
      "Hello Pragati Enterprises, I am interested in Golden Deep Concealed Box (Cunsheild Box).",
    seoTitle: "Golden Deep Concealed Box (Cunsheild) in Kanpur | Pragati Enterprises",
    seoDescription:
      "Deep Golden Metal Concealed / Cunsheild Box from Pragati Enterprises, Kanpur.",
    sourceFolders: ["07"],
  },
  {
    id: "PE-CB-003",
    name: "Octagonal Concealed Box (GI & Coated Series)",
    originalMarketplaceName: "Mild Steel Cunsheild / Black Coated Concealed Box / Silver Cunsheild",
    slug: "silver-concealed-box",
    categorySlug: "metal-concealed-boxes",
    categoryName: "Metal Concealed & Cunsheild Boxes",
    aliases: ["Silver Cunsheild", "Mild Steel Cunsheild", "Silver Concealed Box", "Coated Concealed Box"],
    shortDescription:
      "Deep octagonal galvanized steel concealed light/junction box with circular screw collar and coated finish options demonstrated in videos.",
    detailedDescription:
      "Deep octagonal concealed box constructed from galvanized/coated mild steel with scored side conduit knockouts and an upper circular collar plate for light fittings. Additional color-coated variants (White, Blue, Black) are shown in linked inspection videos.",
    material: "Galvanized Iron / Coated Mild Steel",
    shape: "Octagonal with Circular Opening",
    finish: "Silver GI + Coated Variants (White, Blue, Black)",
    variants: ["Silver GI Finish", "White Coated (VID-02)", "Blue Coated (VID-04)", "Black Coated (VID-05)"],
    applications: [
      "Concealed recessed lighting & spotlight ceiling housings",
      "Residential and commercial junction installations",
    ],
    features: [
      "Galvanized octagonal shell with scored round side knockouts",
      "Circular recessed collar opening with twin mounting screw lugs",
      "Supported by three muted finish-demo inspection clips",
    ],
    mainImage:
      "/assets/products/concealed-boxes/silver-concealed-box/silver-concealed-box-08-01.webp",
    mainImageAlt: "Silver GI Octagonal Concealed Box with circular opening and side knockouts",
    gallery: fourViews(
      "/assets/products/concealed-boxes/silver-concealed-box",
      "silver-concealed-box-08",
      "Octagonal Concealed Box"
    ),
    originalPhotoRef: "WhatsApp Image 2026-12-24 at 12.07.36 PM.jpeg (Folder 08)",
    sourcePlatform: "ExportersIndia / WhatsApp Catalogue",
    sourceUrl: "https://www.exportersindia.com/pragati-enterprises/metal.htm",
    verificationStatus: "CONFIRMED MATCH",
    confidenceLevel: "High",
    unresolvedSpecs: "WhatsApp notes 'Silver Cunsheild 120 GMS'; confirm variant weight and coated SKU availability per order.",
    relatedProductIds: ["PE-CB-001", "PE-CB-002", "PE-JB-001"],
    videoIds: ["VID-02", "VID-04", "VID-05"],
    whatsappMessage:
      "Hello Pragati Enterprises, I am interested in Octagonal Concealed Box (GI & Coated Series).",
    seoTitle: "Silver & Coated Octagonal Concealed Box in Kanpur | Pragati Enterprises",
    seoDescription:
      "GI and powder-coated Octagonal Concealed Boxes from Pragati Enterprises, Kanpur.",
    sourceFolders: ["08"],
    featured: true,
  },
  {
    id: "PE-CB-004",
    name: "Metal Concealed & Ceiling Box (Golden Round)",
    originalMarketplaceName: "Metal Concealed Box / Mild Steel Round Ceiling Box",
    slug: "metal-concealed-box",
    categorySlug: "metal-concealed-boxes",
    categoryName: "Metal Concealed & Cunsheild Boxes",
    aliases: ["Metal Concealed Box", "Round Ceiling Box", "Golden Metal Junction Box"],
    shortDescription:
      "Shallow cylindrical golden metal concealed/ceiling junction box featuring a rolled beaded top rim and four side conduit entries.",
    detailedDescription:
      "Round shallow cylindrical metal concealed and ceiling light box with four scored/open side cable apertures and a rolled lip edge for smooth flush finishing.",
    material: "Golden-Finish Metal",
    shape: "Round Shallow Drum",
    finish: "Golden Metal Finish",
    variants: ["Round Concealed Cup — Rolled Edge"],
    applications: [
      "Shallow ceiling slabs & surface metal conduit junctions",
      "Concealed recessed light mounting points",
    ],
    features: [
      "Rolled beaded mouth rim for clean ceiling cutout interface",
      "Four side conduit entries (open and partially tabbed)",
      "One-piece solid circular bottom base",
    ],
    mainImage:
      "/assets/products/metal-junction-boxes/golden-metal-junction-box/golden-metal-junction-box-20-01.webp",
    mainImageAlt: "Golden Round Metal Concealed and Ceiling Box with rolled edge and side entries",
    gallery: fourViews(
      "/assets/products/metal-junction-boxes/golden-metal-junction-box",
      "golden-metal-junction-box-20",
      "Metal Concealed & Ceiling Box"
    ),
    originalPhotoRef: "WhatsApp Image 2026-12-24 at 12.07.43 PM.jpeg (Folder 20)",
    sourcePlatform: "ExportersIndia",
    sourceUrl: "https://www.exportersindia.com/pragati-enterprises/metal-box.htm",
    verificationStatus: "CONFIRMED MATCH",
    confidenceLevel: "High",
    unresolvedSpecs: "Exact outer diameter, shallow height, and metal thickness unverified.",
    relatedProductIds: ["PE-CB-001", "PE-JB-001", "PE-CA-001"],
    whatsappMessage:
      "Hello Pragati Enterprises, I am interested in Metal Concealed & Ceiling Box (Golden Round).",
    seoTitle: "Metal Concealed & Ceiling Box (Golden Round) | Pragati Enterprises",
    seoDescription:
      "Golden Round Metal Concealed and Ceiling Boxes from Pragati Enterprises, Kanpur.",
    sourceFolders: ["20"],
  },

  // ================= ELECTRICAL & GI JUNCTION BOXES =================
  {
    id: "PE-JB-001",
    name: "GI Electrical Junction & Concealed Box (Silver)",
    originalMarketplaceName: "GI Junction Box / Electrical Junction Box",
    slug: "gi-junction-box",
    categorySlug: "electrical-junction-boxes",
    categoryName: "Electrical & GI Junction Boxes",
    aliases: ["GI Junction Box", "Silver Metal Junction Box", "Electrical Junction Box"],
    shortDescription:
      "Cylindrical silver GI metal electrical junction boxes with smooth rolled collars and opposite circular cable apertures.",
    detailedDescription:
      "Supplied in bulk quantities for electrical distribution and wiring concealed runs, featuring deep cylindrical galvanized/silver metal cups with punched side conduit entries.",
    material: "Galvanized Iron (GI) / Silver Metal",
    shape: "Round",
    finish: "Silver Galvanized Finish",
    variants: ["Silver Cylindrical Junction Cups"],
    applications: [
      "Wiring branch junctions in residential and commercial installations",
      "Bulk hardware contractor & distributor stock",
    ],
    features: [
      "Galvanized cylindrical metal housing with side circular conduit holes",
      "Clean rolled rim construction",
      "Bulk lot availability on direct enquiry",
    ],
    mainImage:
      "/assets/products/metal-junction-boxes/silver-metal-junction-boxes/silver-metal-junction-boxes-05-01.webp",
    mainImageAlt: "Silver GI Electrical Junction Boxes with punched circular side holes",
    gallery: fourViews(
      "/assets/products/metal-junction-boxes/silver-metal-junction-boxes",
      "silver-metal-junction-boxes-05",
      "GI Electrical Junction Box"
    ),
    originalPhotoRef: "WhatsApp Image 2026-12-24 at 12.07.01 PM (1).jpeg (Folder 05)",
    sourcePlatform: "ExportersIndia",
    sourceUrl: "https://www.exportersindia.com/pragati-enterprises/panels-box.htm",
    verificationStatus: "CONFIRMED MATCH",
    confidenceLevel: "High",
    unresolvedSpecs: "Diameter, depth, and metal gauge options confirmed directly with Siddhartha Jain.",
    relatedProductIds: ["PE-CB-001", "PE-CB-004", "PE-CA-001"],
    whatsappMessage:
      "Hello Pragati Enterprises, I am interested in GI Electrical Junction & Concealed Box (Silver).",
    seoTitle: "GI Electrical Junction Box (Silver) in Kanpur | Pragati Enterprises",
    seoDescription:
      "Silver GI Electrical Junction Boxes supplied in bulk from Pragati Enterprises, Kanpur.",
    sourceFolders: ["05"],
    featured: true,
  },

  // ================= MODULAR SWITCH BOXES =================
  {
    id: "PE-MB-001",
    name: "GI / MS Modular Electrical Switch Box",
    originalMarketplaceName: "MS Modular Electrical Box / GI Modular Electrical Box",
    slug: "ms-modular-electrical-box",
    categorySlug: "modular-switch-boxes",
    categoryName: "Modular Switch Boxes",
    aliases: ["MS Modular Box", "GI Modular Box", "Modular Switch Box", "Metal Modular Box"],
    shortDescription:
      "Rectangular concealed steel modular electrical switch enclosure with multi-side conduit knockouts, base holes, and corner fixing lugs.",
    detailedDescription:
      "Rectangular recessed metal switch box engineered for flush wall-mounted modular switches and socket plates. Features stamped multi-side circular conduit knockouts, reinforced folded walls, and slotted mounting lugs. White powder-coated finish variation is demonstrated in VID-01.",
    material: "Galvanized Iron (GI) / Mild Steel (MS)",
    shape: "Rectangular",
    finish: "Silver GI + White Coated Option (VID-01)",
    variants: ["GI Galvanized Box (Folder 10)", "White Coated Variant (VID-01)"],
    applications: [
      "Concealed wall modular switches, power sockets & dimmer plates",
      "Residential apartments, offices & commercial wiring",
    ],
    features: [
      "Pre-stamped circular conduit knockouts on all four walls and back panel",
      "Slotted metallic mounting lugs for switch plate alignment",
      "Available in galvanized and coated finish enquiries",
    ],
    mainImage:
      "/assets/products/modular-switch-boxes/metal-modular-switch-box/metal-modular-switch-box-10-01.webp",
    mainImageAlt: "GI / MS Rectangular Modular Electrical Switch Box with knockouts and lugs",
    gallery: fourViews(
      "/assets/products/modular-switch-boxes/metal-modular-switch-box",
      "metal-modular-switch-box-10",
      "GI / MS Modular Electrical Switch Box"
    ),
    originalPhotoRef: "WhatsApp Image 2026-12-24 at 12.07.37 PM.jpeg (Folder 10)",
    sourcePlatform: "ExportersIndia / TradeIndia",
    sourceUrl: "https://www.exportersindia.com/pragati-enterprises/electrical-box.htm",
    verificationStatus: "CONFIRMED MATCH",
    confidenceLevel: "High",
    unresolvedSpecs: "Available modular module sizes (e.g., 2M–12M) and thickness confirmed on enquiry.",
    relatedProductIds: ["PE-CB-003", "PE-JB-001", "PE-FB-001"],
    videoIds: ["VID-01"],
    whatsappMessage:
      "Hello Pragati Enterprises, I am interested in GI / MS Modular Electrical Switch Box.",
    seoTitle: "GI / MS Modular Electrical Switch Box in Kanpur | Pragati Enterprises",
    seoDescription:
      "GI and Mild Steel Modular Electrical Switch Boxes from Pragati Enterprises, Kanpur.",
    sourceFolders: ["10"],
    featured: true,
  },

  // ================= PVC CONCEALED & CEILING BOXES =================
  {
    id: "PE-PV-001",
    name: "PVC Concealed Box (White & Ivory)",
    originalMarketplaceName: "PVC Concealed Box / PVC Cunsheild and Deep Junction",
    slug: "pvc-concealed-box",
    categorySlug: "pvc-electrical-boxes",
    categoryName: "PVC Concealed & Ceiling Boxes",
    aliases: ["PVC Concealed Box", "PVC Cunsheild", "Deep PVC Junction Box"],
    shortDescription:
      "Smooth molded cylindrical PVC concealed deep boxes in white and ivory shades with concentric side knockouts.",
    detailedDescription:
      "Rust-free, lightweight molded PVC concealed electrical enclosures for wall or ceiling light housings and recessed junctions. Features clean dual-stage circular conduit knockouts ready for conduit pipe termination.",
    material: "Molded Rigid PVC",
    shape: "Round Deep Cylinder",
    finish: "White & Ivory Molded PVC",
    variants: ["White PVC Body", "Ivory PVC Body"],
    applications: [
      "Concealed ceiling & wall recessed lighting boxes",
      "Moisture-prone and non-corrosive electrical conduit layouts",
    ],
    features: [
      "Non-corrosive lightweight molded PVC shell",
      "Dual concentric side knockouts for standard conduit entry",
      "Smooth inner finish for safe wire routing",
    ],
    mainImage:
      "/assets/products/pvc-junction-boxes/white-pvc-junction-boxes/white-pvc-junction-boxes-13-01.webp",
    mainImageAlt: "White and Ivory PVC Concealed Deep Junction Boxes side by side",
    gallery: fourViews(
      "/assets/products/pvc-junction-boxes/white-pvc-junction-boxes",
      "white-pvc-junction-boxes-13",
      "PVC Concealed Box"
    ),
    originalPhotoRef: "WhatsApp Image 2026-12-24 at 12.07.40 PM.jpeg (Folder 13)",
    sourcePlatform: "ExportersIndia / WhatsApp Catalogue",
    sourceUrl: "https://www.exportersindia.com/pragati-enterprises/plastic-boxes.htm",
    verificationStatus: "CONFIRMED MATCH",
    confidenceLevel: "High",
    unresolvedSpecs: "Wall thickness and standard size range verified on enquiry.",
    relatedProductIds: ["PE-PV-002", "PE-CA-002", "PE-JC-001"],
    whatsappMessage:
      "Hello Pragati Enterprises, I am interested in PVC Concealed Box (White & Ivory).",
    seoTitle: "PVC Concealed Box (White & Ivory) in Kanpur | Pragati Enterprises",
    seoDescription:
      "White and Ivory PVC Concealed and Deep Junction Boxes from Pragati Enterprises, Kanpur.",
    sourceFolders: ["13"],
    featured: true,
  },
  {
    id: "PE-PV-002",
    name: "PVC Ceiling & 4-Way Surface Junction Boxes (Multicolor)",
    originalMarketplaceName: "Plain PVC Ceiling Box / Round PVC Deep Junction Box (4-Way)",
    slug: "pvc-ceiling-junction-boxes",
    categorySlug: "pvc-electrical-boxes",
    categoryName: "PVC Concealed & Ceiling Boxes",
    aliases: ["PVC Ceiling Box", "4-Way PVC Junction Box", "Deep PVC Junction Box"],
    shortDescription:
      "Assorted multicolor deep cylindrical PVC boxes (white, yellow, blue, green) paired with orange 4-way surface conduit junction boxes.",
    detailedDescription:
      "Multi-color molded PVC electrical boxes combining deep round concealed cups in white, yellow, blue, and green colors alongside orange 4-way circular surface conduit junction boxes for branched wiring routes.",
    material: "Molded Rigid PVC",
    shape: "Round Deep & 4-Way Surface",
    finish: "White, Yellow, Blue, Green & Orange PVC",
    variants: ["Deep Cylindrical Cups", "4-Way Orange Surface Junction Boxes"],
    applications: [
      "Color-coded concealed and surface conduit circuits",
      "Multi-direction PVC pipe branching installations",
    ],
    features: [
      "High-visibility color assortment for multi-circuit wiring",
      "Includes 4-way radial socket outlets on top junction boxes",
      "Side-entry circular knockouts on cylindrical base units",
    ],
    mainImage:
      "/assets/products/pvc-junction-boxes/multicolor-pvc-junction-boxes/multicolor-pvc-junction-boxes-16-01.webp",
    mainImageAlt: "Multicolor PVC deep boxes stacked with orange 4-way surface junction boxes",
    gallery: fourViews(
      "/assets/products/pvc-junction-boxes/multicolor-pvc-junction-boxes",
      "multicolor-pvc-junction-boxes-16",
      "PVC Ceiling & 4-Way Surface Junction Boxes"
    ),
    originalPhotoRef: "WhatsApp Image 2026-12-24 at 12.07.41 PM.jpeg (Folder 16)",
    sourcePlatform: "ExportersIndia",
    sourceUrl: "https://www.exportersindia.com/pragati-enterprises/panels-box.htm",
    verificationStatus: "CONFIRMED MATCH",
    confidenceLevel: "High",
    unresolvedSpecs: "Confirm conduit socket size and per-pack quantities directly with owner.",
    relatedProductIds: ["PE-PV-001", "PE-JC-001", "PE-CA-002"],
    whatsappMessage:
      "Hello Pragati Enterprises, I am interested in PVC Ceiling & 4-Way Surface Junction Boxes (Multicolor).",
    seoTitle: "Multicolor PVC Ceiling & 4-Way Junction Boxes | Pragati Enterprises",
    seoDescription:
      "Multicolor PVC Deep & 4-Way Ceiling Junction Boxes from Pragati Enterprises, Kanpur.",
    sourceFolders: ["16"],
  },

  // ================= CONDUIT BENDS & RINGS =================
  {
    id: "PE-CA-001",
    name: "Round Metal Conduit Junction Ring",
    originalMarketplaceName: "Electrical Junction Box / Round Concealed Light Ring",
    slug: "metal-conduit-junction-ring",
    categorySlug: "conduit-accessories",
    categoryName: "Conduit Bends & Rings",
    aliases: ["Metal Conduit Ring", "Conduit Spacer Collar", "Round Metal Junction Ring"],
    shortDescription:
      "Open cylindrical brushed-metal conduit collar ring with large oval side cable ports and rolled edge seam.",
    detailedDescription:
      "Compact cylindrical brushed champagne/silver-tinted metal conduit collar featuring wide oval side apertures and a rolled lower seam edge. Supplied for recessed conduit routing or extension spacing; exact nomenclature and diameter are pending final directory confirmation.",
    material: "Metal Collar Band",
    shape: "Open Cylindrical Ring",
    finish: "Brushed Champagne / Silver Metal Tint",
    variants: ["Compact Ring Collar"],
    applications: [
      "Conduit spacing and circular cable pass-through junctions",
      "Recessed ceiling and wall fitting sleeves",
    ],
    features: [
      "Wide oval punched cable pass-through openings on sidewalls",
      "Rolled rim edge for structural rigidity",
      "Open-base collar silhouette",
    ],
    mainImage:
      "/assets/products/conduit-accessories/silver-metal-conduit-box/silver-metal-conduit-box-15-01.webp",
    mainImageAlt: "Round Metal Conduit Junction Ring with large side oval cable holes",
    gallery: fourViews(
      "/assets/products/conduit-accessories/silver-metal-conduit-box",
      "silver-metal-conduit-box-15",
      "Round Metal Conduit Junction Ring"
    ),
    originalPhotoRef: "WhatsApp Image 2026-12-24 at 12.07.41 PM (2).jpeg (Folder 15)",
    sourcePlatform: "ExportersIndia (General Electrical Conduit Fitting Category)",
    sourceUrl: "https://www.exportersindia.com/pragati-enterprises/light-box.htm",
    verificationStatus: "PROBABLE MATCH - NEEDS VERIFICATION",
    confidenceLevel: "Medium",
    unresolvedSpecs: "Confirm exact trade name (Extension Ring vs Open Concealed Collar) and diameter with client.",
    relatedProductIds: ["PE-JB-001", "PE-CB-004", "PE-CA-002"],
    whatsappMessage:
      "Hello Pragati Enterprises, I am interested in Round Metal Conduit Junction Ring.",
    seoTitle: "Round Metal Conduit Junction Ring | Pragati Enterprises Kanpur",
    seoDescription:
      "Metal Conduit Junction Collar Rings for electrical wiring installations from Pragati Enterprises, Kanpur.",
    sourceFolders: ["15"],
  },
  {
    id: "PE-CA-002",
    name: "PVC Pipe Bend (Conduit Elbow)",
    originalMarketplaceName: "PVC Pipe Bend / Plastic Elbow",
    slug: "pvc-conduit-pipe-bend",
    categorySlug: "conduit-accessories",
    categoryName: "Conduit Bends & Rings",
    aliases: ["PVC Pipe Bend", "Plastic Elbow", "90-Degree PVC Conduit Bend"],
    shortDescription:
      "White 90-degree rigid PVC electrical conduit elbow bend with belled socket ends for flush wall and slab turns.",
    detailedDescription:
      "Smooth-sweep 90-degree rigid PVC electrical conduit bend engineered to guide electrical wires smoothly around right-angle wall and slab corners without sharp bends.",
    material: "Rigid PVC",
    shape: "90-Degree Curved Elbow",
    finish: "White Smooth PVC",
    variants: ["White 90-Degree Bend"],
    applications: [
      "Right-angle bends in concealed wall and concrete slab conduits",
      "Surface PVC pipe routing transitions",
    ],
    features: [
      "Swept 90-degree radius prevents wire insulation snagging",
      "Socketed collar ends for snug pipe push-fit assembly",
      "Lightweight, non-conductive rigid PVC body",
    ],
    mainImage:
      "/assets/products/conduit-accessories/pvc-conduit-pipe-bend/pvc-conduit-pipe-bend-17-01.webp",
    mainImageAlt: "White 90-degree PVC Pipe Bend (Conduit Elbow)",
    gallery: fourViews(
      "/assets/products/conduit-accessories/pvc-conduit-pipe-bend",
      "pvc-conduit-pipe-bend-17",
      "PVC Pipe Bend (Conduit Elbow)"
    ),
    originalPhotoRef: "WhatsApp Image 2026-12-24 at 12.07.42 PM (1).jpeg (Folder 17)",
    sourcePlatform: "ExportersIndia",
    sourceUrl: "https://www.exportersindia.com/pragati-enterprises/pipes-fittings.htm",
    verificationStatus: "CONFIRMED MATCH",
    confidenceLevel: "High",
    unresolvedSpecs: "Confirm pipe OD compatibility (e.g. 20mm / 25mm / 1 inch) directly on enquiry.",
    relatedProductIds: ["PE-PV-001", "PE-PV-002", "PE-JC-001"],
    whatsappMessage:
      "Hello Pragati Enterprises, I am interested in PVC Pipe Bend (Conduit Elbow).",
    seoTitle: "PVC Pipe Bend (Conduit Elbow) in Kanpur | Pragati Enterprises",
    seoDescription:
      "Rigid white 90-degree PVC Pipe Bends and Plastic Elbows from Pragati Enterprises, Kanpur.",
    sourceFolders: ["17"],
  },

  // ================= SURFACE PVC JUNCTION BOXES =================
  {
    id: "PE-JC-001",
    name: "White PVC Surface Junction Boxes with Lid",
    originalMarketplaceName: "White / Off-White PVC Surface Junction Box",
    slug: "white-pvc-surface-junction-boxes",
    categorySlug: "junction-box-covers",
    categoryName: "Surface PVC Junction Boxes",
    aliases: ["White PVC Junction Box", "Surface PVC Box with Cover", "Round PVC Junction Box"],
    shortDescription:
      "Bulk pouch pack of molded white/off-white round PVC surface junction boxes fitted with dual-screw covers and side conduit sockets.",
    detailedDescription:
      "Inspected closely from original client polybag photography (Folder 18): complete round PVC surface junction boxes incorporating protruding side pipe sockets alongside circular lids secured by two machine screws—not merely loose cover discs.",
    material: "Molded White / Ivory PVC with Metal Screws",
    shape: "Round Surface Box + Lid",
    finish: "White / Off-White PVC",
    variants: ["Retail / Wholesale Multi-Unit Pouch Pack"],
    applications: [
      "Exposed surface PVC conduit junctions & T/4-way branches",
      "Hardware counter & electrician bulk distribution",
    ],
    features: [
      "Integrated cylindrical side conduit entry sockets underneath lid",
      "Flat circular top inspection lid fastened by twin screws",
      "Supplied in multi-unit clear polybag packs",
    ],
    mainImage:
      "/assets/products/junction-box-covers/white-round-junction-box-covers/white-round-junction-box-covers-18-01.webp",
    mainImageAlt: "Pack of White PVC Round Surface Junction Boxes with screw-mounted covers",
    gallery: fourViews(
      "/assets/products/junction-box-covers/white-round-junction-box-covers",
      "white-round-junction-box-covers-18",
      "White PVC Surface Junction Boxes with Lid"
    ),
    originalPhotoRef: "WhatsApp Image 2026-12-24 at 12.07.42 PM (2).jpeg (Folder 18)",
    sourcePlatform: "Client Supplied Stock",
    sourceUrl: "https://www.exportersindia.com/pragati-enterprises/panels-box.htm",
    verificationStatus: "CLIENT SUPPLIED - NO MARKETPLACE MATCH",
    confidenceLevel: "High",
    unresolvedSpecs: "Confirm conduit way count (2/3/4-way) and pouch piece count with Siddhartha Jain.",
    relatedProductIds: ["PE-JC-002", "PE-PV-001", "PE-CA-002"],
    whatsappMessage:
      "Hello Pragati Enterprises, I am interested in White PVC Surface Junction Boxes with Lid.",
    seoTitle: "White PVC Surface Junction Boxes with Lid | Pragati Enterprises",
    seoDescription:
      "White PVC round surface junction boxes with screw-secured covers from Pragati Enterprises, Kanpur.",
    sourceFolders: ["18"],
  },
  {
    id: "PE-JC-002",
    name: "Black PVC Round Junction Box with Cover",
    originalMarketplaceName: "Black Round Surface Electrical Junction Box",
    slug: "black-pvc-junction-box",
    categorySlug: "junction-box-covers",
    categoryName: "Surface PVC Junction Boxes",
    aliases: ["Black PVC Junction Box", "Black Electrical Surface Box", "Round Junction Box"],
    shortDescription:
      "Molded black PVC circular surface junction box featuring side cable conduit sockets and a recessed two-screw top lid.",
    detailedDescription:
      "Verified from original client photo (Folder 19): compact black molded PVC surface electrical box with protruding side pipe entry hubs and a flat lid secured by two brass-toned screws.",
    material: "Molded Black PVC with Metal Screws",
    shape: "Round Surface Box + Cover",
    finish: "Black PVC",
    variants: ["Single Black Circular Box with 2-Screw Lid"],
    applications: [
      "Surface black conduit wiring branches & cable splices",
      "Industrial and utility shed electrical runs",
    ],
    features: [
      "Compact round black PVC housing with side pipe ports",
      "Removable lid fitted with dual brass-toned screws",
      "Weather-resistant non-conductive enclosure",
    ],
    mainImage:
      "/assets/products/junction-box-covers/black-round-electrical-cover/black-round-electrical-cover-19-01.webp",
    mainImageAlt: "Black PVC Round Junction Box with dual-screw cover and side ports",
    gallery: fourViews(
      "/assets/products/junction-box-covers/black-round-electrical-cover",
      "black-round-electrical-cover-19",
      "Black PVC Round Junction Box with Cover"
    ),
    originalPhotoRef: "WhatsApp Image 2026-12-24 at 12.07.42 PM.jpeg (Folder 19)",
    sourcePlatform: "Client Supplied Stock",
    sourceUrl: "https://www.exportersindia.com/pragati-enterprises/panels-box.htm",
    verificationStatus: "CLIENT SUPPLIED - NO MARKETPLACE MATCH",
    confidenceLevel: "High",
    unresolvedSpecs: "Confirm outlet way configuration and compatible conduit pipe size on enquiry.",
    relatedProductIds: ["PE-JC-001", "PE-FB-003", "PE-PV-002"],
    whatsappMessage:
      "Hello Pragati Enterprises, I am interested in Black PVC Round Junction Box with Cover.",
    seoTitle: "Black PVC Round Junction Box with Cover | Pragati Enterprises",
    seoDescription:
      "Black PVC round surface electrical junction boxes with dual-screw lid from Pragati Enterprises, Kanpur.",
    sourceFolders: ["19"],
  },

  // ================= INDUSTRIAL PACKAGING PRODUCTS =================
  {
    id: "PE-PK-001",
    name: "Transparent Wrapping Film Roll",
    originalMarketplaceName: "Packaging Stretch Film / Wrapping Film",
    slug: "transparent-wrapping-film-roll",
    categorySlug: "industrial-packaging",
    categoryName: "Industrial Packaging Products",
    aliases: ["Stretch Film", "Wrapping Film Roll", "Transparent Stretch Wrap"],
    shortDescription:
      "Non-adhesive clear protective wrapping film roll wound on a cardboard core for parcel bundling and transit protection.",
    detailedDescription:
      "Clear protective stretch / wrapping film supplied by Pragati Enterprises for warehouse bundling, box over-wrapping, and pallet dispatch protection. Group presentation photos illustrate visual appearance only; confirm film grade, roll width, length, and bulk pricing directly with Siddhartha Jain.",
    material: "Transparent Protective Wrapping Film (Non-Adhesive)",
    shape: "Cylindrical Roll on Cardboard Core",
    finish: "Clear Transparent Film",
    variants: ["Single Roll & Bulk Pack Enquiries Supported"],
    applications: [
      "Bundling electrical hardware cartons and multi-box lots",
      "Dust and surface moisture protection during storage & transport",
      "Pallet and parcel transit over-wrapping",
    ],
    features: [
      "Non-adhesive clear wrapping film wound on a rigid cardboard core",
      "Provides clean, transparent parcel bundling visibility",
      "Specifications and roll sizes confirmed on direct enquiry",
    ],
    mainImage:
      "/assets/products/industrial-packaging/wrapping-film/wrapping-film-01.webp",
    mainImageAlt: "Transparent wrapping film roll on hollow cardboard core",
    gallery: [
      {
        src: "/assets/products/industrial-packaging/wrapping-film/wrapping-film-01.webp",
        alt: "Transparent wrapping film roll angled studio view showing cardboard core",
        caption: "Hero Roll View",
      },
      {
        src: "/assets/products/industrial-packaging/wrapping-film/wrapping-film-02.webp",
        alt: "Transparent wrapping film roll upright view",
        caption: "Upright Roll View",
      },
      {
        src: "/assets/products/industrial-packaging/wrapping-film/wrapping-film-03.webp",
        alt: "Pair of transparent wrapping film rolls",
        caption: "Paired Presentation View",
      },
      {
        src: "/assets/products/industrial-packaging/wrapping-film/wrapping-film-04.webp",
        alt: "Bulk cluster presentation of transparent wrapping film rolls",
        caption: "Bulk Illustration View",
      },
    ],
    originalPhotoRef: "Client Packaging Catalogue Ref 091945 (wrapping-film-01..04)",
    sourcePlatform: "Client Packaging Supply",
    sourceUrl: "https://wa.me/918090688880",
    verificationStatus: "CLIENT SUPPLIED - NO MARKETPLACE MATCH",
    confidenceLevel: "High",
    unresolvedSpecs: "Confirm film gauge, width, core ID, and weight per roll with client.",
    relatedProductIds: ["PE-PK-002", "PE-PK-003", "PE-CB-001"],
    whatsappMessage:
      "Hello Pragati Enterprises, I am interested in Transparent Wrapping Film Roll.",
    seoTitle: "Transparent Wrapping Film Roll in Kanpur | Pragati Enterprises",
    seoDescription:
      "Clear protective wrapping film rolls for parcel bundling and transit protection from Pragati Enterprises, Kanpur.",
    sourceFolders: ["wrapping-film"],
    featured: true,
  },
  {
    id: "PE-PK-002",
    name: "Brown BOPP Packing Tape",
    originalMarketplaceName: "Bopp Tapes / Brown BOPP Packing Tape",
    slug: "brown-packing-tape",
    categorySlug: "industrial-packaging",
    categoryName: "Industrial Packaging Products",
    aliases: ["BOPP Tape", "Brown Packing Tape", "Carton Sealing Tape"],
    shortDescription:
      "Brown self-adhesive BOPP carton sealing tape supplied in multi-roll columns for corrugated boxes and hardware dispatch.",
    detailedDescription:
      "Brown BOPP packing tape listed across Pragati Enterprises' WhatsApp and ExportersIndia catalogues for carton sealing and commercial dispatch. Open-core pack views are displayed here while closed-end pack illustrations remain quarantined outside the public gallery.",
    material: "Brown Self-Adhesive BOPP Film",
    shape: "Circular Tape Rolls on Hollow Core",
    finish: "Brown Adhesive BOPP",
    variants: ["Single & Bulk Sleeve Enquiries Supported"],
    applications: [
      "Corrugated box and wholesale carton sealing",
      "Electrical fitting master pack closure",
    ],
    features: [
      "Brown self-adhesive carton sealing tape on standard cardboard core",
      "Supported by ExportersIndia ('Bopp Tapes') and client WhatsApp catalogue",
      "Width, meter length, and brand details confirmed directly on quotation",
    ],
    mainImage:
      "/assets/products/industrial-packaging/brown-packing-tape/brown-packing-tape-01.webp",
    mainImageAlt: "Sleeve pack of Brown BOPP Packing Tape rolls showing open cardboard core",
    gallery: [
      {
        src: "/assets/products/industrial-packaging/brown-packing-tape/brown-packing-tape-01.webp",
        alt: "Angled column pack of brown BOPP packing tape with hollow core",
        caption: "Angled Sleeve View",
      },
      {
        src: "/assets/products/industrial-packaging/brown-packing-tape/brown-packing-tape-02.webp",
        alt: "Upright stack of brown packing tape rolls",
        caption: "Upright Stack View",
      },
    ],
    originalPhotoRef: "Client Packaging Catalogue Ref 091955 (brown-packing-tape-01..02; 03..04 excluded)",
    sourcePlatform: "ExportersIndia / WhatsApp Catalogue",
    sourceUrl: "https://www.exportersindia.com/pragati-enterprises/tapes.htm",
    verificationStatus: "CONFIRMED MATCH",
    confidenceLevel: "High",
    unresolvedSpecs: "Confirm roll width, length, micron thickness, and sleeve roll count with owner.",
    relatedProductIds: ["PE-PK-003", "PE-PK-001", "PE-CB-001"],
    whatsappMessage:
      "Hello Pragati Enterprises, I am interested in Brown BOPP Packing Tape.",
    seoTitle: "Brown BOPP Packing Tape in Kanpur | Pragati Enterprises",
    seoDescription:
      "Wholesale Brown BOPP Packing Tape for carton sealing from Pragati Enterprises, Ispat Nagar, Kanpur.",
    sourceFolders: ["brown-packing-tape"],
    featured: true,
  },
  {
    id: "PE-PK-003",
    name: "Transparent BOPP Packing Tape",
    originalMarketplaceName: "Bopp Tapes / Clear BOPP Packing Tape",
    slug: "transparent-packing-tape",
    categorySlug: "industrial-packaging",
    categoryName: "Industrial Packaging Products",
    aliases: ["Clear BOPP Tape", "Transparent Packing Tape", "BOPP Tapes"],
    shortDescription:
      "Clear self-adhesive BOPP packing tape rolls for visible-label carton sealing and commercial dispatch.",
    detailedDescription:
      "Transparent self-adhesive BOPP packing tape for clean box sealing and shipping label protection. Note: preview core markings shown in illustrations are illustrative only and await owner brand confirmation; contact Pragati Enterprises for actual stock branding and dimensions.",
    material: "Clear Self-Adhesive BOPP Film",
    shape: "Circular Tape Roll on Cardboard Core",
    finish: "Clear Transparent BOPP",
    variants: ["Single & Paired Preview Views (Core Marking Illustrative)"],
    applications: [
      "Transparent carton closure and dispatch sealing",
      "Label protection on printed boxes and parcels",
    ],
    features: [
      "Clear transparent self-adhesive finish preserves carton graphics",
      "Illustration core print pending owner brand confirmation",
      "Available for bulk carton and roll enquiries",
    ],
    mainImage:
      "/assets/products/industrial-packaging/clear-packing-tape/clear-packing-tape-02.webp",
    mainImageAlt: "Transparent BOPP Packing Tape roll on cardboard core",
    gallery: [
      {
        src: "/assets/products/industrial-packaging/clear-packing-tape/clear-packing-tape-02.webp",
        alt: "Upright roll of transparent BOPP packing tape",
        caption: "Upright Roll View (Core Print Illustrative)",
      },
      {
        src: "/assets/products/industrial-packaging/clear-packing-tape/clear-packing-tape-03.webp",
        alt: "Two rolls of transparent BOPP packing tape",
        caption: "Paired Rolls View (Core Print Illustrative)",
      },
    ],
    originalPhotoRef: "Client Packaging Catalogue Ref 092005 (clear-packing-tape-02..03; 01 & 04 excluded)",
    sourcePlatform: "ExportersIndia / Client Packaging Supply",
    sourceUrl: "https://www.exportersindia.com/pragati-enterprises/tapes.htm",
    verificationStatus: "UNVERIFIED SPECIFICATION",
    confidenceLevel: "Medium",
    unresolvedSpecs: "Confirm genuine inner-core brand markings, width, length, and carton packing before live release.",
    relatedProductIds: ["PE-PK-002", "PE-PK-001", "PE-JC-001"],
    whatsappMessage:
      "Hello Pragati Enterprises, I am interested in Transparent BOPP Packing Tape.",
    seoTitle: "Transparent BOPP Packing Tape in Kanpur | Pragati Enterprises",
    seoDescription:
      "Transparent BOPP Packing Tape for clear carton sealing from Pragati Enterprises, Kanpur.",
    sourceFolders: ["clear-packing-tape"],
    featured: true,
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): ProductItem[] {
  return PRODUCTS.filter((p) => p.categorySlug === categorySlug);
}

export function getRelatedProducts(ids: string[]): ProductItem[] {
  return ids
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is ProductItem => Boolean(p));
}

export function getVideosForProduct(videoIds?: string[]): ProductVideo[] {
  if (!videoIds || videoIds.length === 0) return [];
  return videoIds
    .map((vid) => PRODUCT_VIDEOS.find((v) => v.id === vid))
    .filter((v): v is ProductVideo => Boolean(v));
}

export function getProductWhatsAppUrl(product: ProductItem, baseUrl: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, "");
  const fullUrl = `${cleanBase}/products/${product.slug}/`;
  return buildWhatsAppEnquiryUrl(product.name, fullUrl);
}
