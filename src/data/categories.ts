export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  seoDescription: string;
  featuredImage?: string;
  featuredImageAlt?: string;
}

export const CATEGORIES: ProductCategory[] = [
  {
    id: "CAT-01",
    slug: "ceiling-fan-boxes",
    name: "Ceiling Fan Boxes",
    shortName: "Fan Boxes",
    description:
      "Octagonal, Mild Steel Katora (Round), Powder Coated Metal, Concealed, and PVC ceiling fan boxes with suspension rods or hooks.",
    seoDescription:
      "Ceiling fan boxes including Octagonal Fan Box, Mild Steel Katora Fan Box, Powder Coated Fan Box, and PVC Fan Box in Kanpur from Pragati Enterprises.",
    featuredImage:
      "/assets/products/ceiling-fan-boxes/golden-octagonal-fan-box/golden-octagonal-fan-box-01-01.webp",
    featuredImageAlt: "Octagonal Ceiling Fan Box in golden finish with support rod",
  },
  {
    id: "CAT-02",
    slug: "metal-concealed-boxes",
    name: "Metal Concealed & Cunsheild Boxes",
    shortName: "Concealed Boxes",
    description:
      "Deep round and octagonal Zinc, GI, and Mild Steel concealed boxes (Cunsheild boxes) for slab and ceiling light fittings.",
    seoDescription:
      "Zinc Concealed Box, Golden Cunsheild Box, Octagonal Concealed Box, and Metal Ceiling Box in Kanpur from Pragati Enterprises.",
    featuredImage:
      "/assets/products/concealed-boxes/silver-concealed-box/silver-concealed-box-08-01.webp",
    featuredImageAlt: "Octagonal Concealed Box in silver GI finish",
  },
  {
    id: "CAT-03",
    slug: "electrical-junction-boxes",
    name: "Electrical & GI Junction Boxes",
    shortName: "GI Junction Boxes",
    description:
      "Galvanized iron (GI) electrical junction boxes with side cable entries for recessed wiring distribution.",
    seoDescription:
      "GI Junction Boxes and metal concealed distribution enclosures in Kanpur from Pragati Enterprises.",
    featuredImage:
      "/assets/products/metal-junction-boxes/silver-metal-junction-boxes/silver-metal-junction-boxes-05-01.webp",
    featuredImageAlt: "Silver GI electrical junction boxes",
  },
  {
    id: "CAT-04",
    slug: "modular-switch-boxes",
    name: "Modular Switch Boxes",
    shortName: "Modular Boxes",
    description:
      "GI and Mild Steel (MS) flush modular electrical boxes with multi-side conduit knockouts and mounting lugs.",
    seoDescription:
      "MS Modular Electrical Box and GI Modular Electrical Box in Kanpur from Pragati Enterprises.",
    featuredImage:
      "/assets/products/modular-switch-boxes/metal-modular-switch-box/metal-modular-switch-box-10-01.webp",
    featuredImageAlt: "GI and MS rectangular modular electrical switch box",
  },
  {
    id: "CAT-05",
    slug: "pvc-electrical-boxes",
    name: "PVC Concealed & Ceiling Boxes",
    shortName: "PVC Boxes",
    description:
      "White, ivory, and multicolor PVC concealed deep boxes and 4-way PVC ceiling junction boxes.",
    seoDescription:
      "PVC Concealed Box, PVC Cunsheild Deep Junction Box, and PVC Ceiling Boxes in Kanpur.",
    featuredImage:
      "/assets/products/pvc-junction-boxes/multicolor-pvc-junction-boxes/multicolor-pvc-junction-boxes-16-01.webp",
    featuredImageAlt: "Multicolor PVC deep electrical boxes and orange 4-way ceiling junction boxes",
  },
  {
    id: "CAT-06",
    slug: "conduit-accessories",
    name: "Conduit Bends & Rings",
    shortName: "Conduit Fittings",
    description:
      "Rigid PVC pipe bends (plastic elbows) and metal conduit junction rings for electrical piping runs.",
    seoDescription:
      "PVC Pipe Bend, Plastic Elbow, and Round Metal Conduit Junction Rings in Kanpur, Uttar Pradesh.",
    featuredImage:
      "/assets/products/conduit-accessories/pvc-conduit-pipe-bend/pvc-conduit-pipe-bend-17-01.webp",
    featuredImageAlt: "White 90-degree rigid PVC conduit pipe bend",
  },
  {
    id: "CAT-07",
    slug: "junction-box-covers",
    name: "Surface PVC Junction Boxes",
    shortName: "Surface Boxes",
    description:
      "White and black molded PVC round surface junction boxes fitted with dual-screw covers and side conduit ports.",
    seoDescription:
      "White and black PVC surface electrical junction boxes with lids in Kanpur.",
    featuredImage:
      "/assets/products/junction-box-covers/black-round-electrical-cover/black-round-electrical-cover-19-01.webp",
    featuredImageAlt: "Black PVC round surface junction box with dual-screw cover",
  },
  {
    id: "CAT-08",
    slug: "industrial-packaging",
    name: "Industrial Packaging Products",
    shortName: "Packaging Products",
    description:
      "Transparent wrapping stretch film rolls, brown BOPP packing tape, and transparent BOPP packing tape for dispatch packaging.",
    seoDescription:
      "Transparent wrapping film rolls, brown BOPP packing tape, and transparent BOPP packing tape from Pragati Enterprises, Kanpur.",
    featuredImage:
      "/assets/products/industrial-packaging/wrapping-film/wrapping-film-01.webp",
    featuredImageAlt: "Transparent wrapping film roll on cardboard core",
  },
];

export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return CATEGORIES.find((cat) => cat.slug === slug);
}
