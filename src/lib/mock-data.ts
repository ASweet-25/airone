import diffJd116Asset from "@/assets/diffuser-jd116.png.asset.json";
import diffJ326Asset from "@/assets/diffuser-j326.png.asset.json";
import diffJ316Asset from "@/assets/diffuser-j316.png.asset.json";
import diffJh333lAsset from "@/assets/diffuser-jh333l.png.asset.json";
import aironeNo1Asset from "@/assets/airone-no-1.png.asset.json";
import aironeNo2Asset from "@/assets/airone-no-2.png.asset.json";
import aironeNo3Asset from "@/assets/airone-no-3.png.asset.json";
import aironeNo4Asset from "@/assets/airone-no-4.png.asset.json";

const diffJd116 = diffJd116Asset.url;
const diffJ326 = diffJ326Asset.url;
const diffJ316 = diffJ316Asset.url;
const diffJh333l = diffJh333lAsset.url;

export type ScentFamily = "Citrus" | "Woody" | "Floral" | "Green" | "Oriental" | "Gourmand";
export type ProductCategory = "tracks" | "diffusers";
export type ProductLine = "signature" | "system";
export type SpaceTag = "Bedroom" | "Bathroom" | "HVAC" | "Lobby" | "Entryway";

export const SPACE_TAGS: SpaceTag[] = ["Bedroom", "Bathroom", "HVAC", "Lobby", "Entryway"];

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  line: ProductLine;
  type: string;
  family: ScentFamily[];
  intensity: number;
  notes: { top: string[]; heart: string[]; base: string[] };
  notesShort: string;
  description: string;
  longDescription: string;
  price: number;
  sizes: { label: string; price: number }[];
  image: string;
  gallery: string[];
  // Optional editorial fields
  numberLabel?: string; // "No. 1", "No. 01"
  tagline?: string; // "Modern Luxury", "Timeless Woods"
  profile?: string[]; // Chips: e.g. ["Bright Citrus", "Soft Leather", "Warm Woods"]
  perfectFor?: string[]; // Checklist rooms/use-cases
  spaces?: SpaceTag[]; // Where the system is best used
  recommendedSize?: string; // Fragrance refill bottle size a system takes
  tankMl?: number; // Built-in scent tank capacity, in millilitres
  inspiration?: { line: string; caption: string; tint: string }; // Per-scent inspiration panel
  comingSoon?: boolean; // Show "Name coming soon" state
  preOrder?: boolean; // Out of stock, purchasable now as a pre-order
  hidden?: boolean; // Excluded from collection grids (direct link only)
}

export const products: Product[] = [
  // ─────────── SIGNATURE FRAGRANCES ───────────
  {
    slug: "airone-no-1",
    name: "Aironé No. 1",
    numberLabel: "No. 1",
    tagline: "Modern Luxury",
    category: "tracks",
    line: "signature",
    type: "Signature Fragrance Refill",
    family: ["Citrus", "Woody"],
    intensity: 3,
    profile: ["Bright Citrus", "Soft Leather", "Warm Woods"],
    perfectFor: ["Living Rooms", "Entryways", "Offices", "Open Concept Homes"],
    notes: {
      top: ["Orange", "Tropical Fruits", "Leather"],
      heart: ["Cardamom", "Vetiver", "Violet"],
      base: ["Sandalwood", "Iris", "Cedar"],
    },
    notesShort: "orange · leather · sandalwood",
    description: "Sophisticated. Effortlessly upscale.",
    longDescription:
      "Designed for those who want their home to feel like a modern boutique hotel—welcoming, refined, and unforgettable.",
    inspiration: { line: "Marble, morning light, and the door held open for you.", caption: "Modern Luxury — the arrival", tint: "linear-gradient(135deg, rgba(214,178,110,0.30), rgba(120,90,50,0.10))" },
    price: 79,
    sizes: [
      { label: "8 oz", price: 79 },
      { label: "16 oz", price: 120 },
    ],
    image: aironeNo1Asset.url,
    gallery: [aironeNo1Asset.url],
  },
  {
    slug: "airone-no-2",
    name: "Aironé No. 2",
    numberLabel: "No. 2",
    tagline: "Timeless Woods",
    category: "tracks",
    line: "signature",
    type: "Signature Fragrance Refill",
    family: ["Woody", "Oriental"],
    intensity: 4,
    profile: ["Sandalwood", "Cedar", "Leather", "Amber"],
    perfectFor: ["Offices", "Libraries", "Bedrooms", "Luxury Homes"],
    notes: {
      top: ["Cardamom", "Cucumber"],
      heart: ["Amber", "Leather", "Violet"],
      base: ["Musk", "Sandalwood", "Cedar", "Fir"],
    },
    notesShort: "sandalwood · cedar · amber",
    description: "Warm. Grounded. Refined.",
    longDescription:
      "A sophisticated blend of woods and soft leather that creates depth without overpowering the room. Grounded, quiet, and enduring.",
    inspiration: { line: "A library at dusk. Leather, resin, and no need to speak.", caption: "Timeless Woods — the study", tint: "linear-gradient(135deg, rgba(96,72,48,0.55), rgba(28,24,20,0.20))" },
    price: 79,
    sizes: [
      { label: "8 oz", price: 79 },
      { label: "16 oz", price: 120 },
    ],
    image: aironeNo2Asset.url,
    gallery: [aironeNo2Asset.url],
  },
  {
    slug: "airone-no-3",
    name: "Aironé No. 3",
    numberLabel: "No. 3",
    tagline: "Lasting Impression",
    category: "tracks",
    line: "signature",
    type: "Signature Fragrance Refill",
    family: ["Oriental", "Gourmand"],
    intensity: 5,
    profile: ["Warm", "Elegant", "Smooth", "Addictive"],
    perfectFor: ["Living Rooms", "Master Bedrooms", "Luxury Retail", "Boutique Spaces"],
    notes: {
      top: ["Saffron", "Almond"],
      heart: ["Jasmine", "Cedarwood"],
      base: ["Ambergris", "Caramel"],
    },
    notesShort: "saffron · jasmine · ambergris",
    description: "Warm. Elegant. Memorable.",
    longDescription:
      "Created for those who want guests to walk in and immediately ask, “What is that smell?” Rich saffron and almond open the fragrance before jasmine and cedarwood add elegance. The finish is smooth, warm, and unforgettable with ambergris and caramel.",
    inspiration: { line: "The last hour of a long dinner, when nobody wants to leave.", caption: "Lasting Impression — the after-hours", tint: "linear-gradient(135deg, rgba(184,74,50,0.35), rgba(214,178,110,0.18))" },
    price: 79,
    sizes: [
      { label: "8 oz", price: 79 },
      { label: "16 oz", price: 120 },
    ],
    image: aironeNo3Asset.url,
    gallery: [aironeNo3Asset.url],
  },
  {
    slug: "airone-no-4",
    name: "Aironé No. 4",
    numberLabel: "No. 4",
    tagline: "Coastal Retreat",
    category: "tracks",
    line: "signature",
    type: "Signature Fragrance Refill",
    family: ["Floral", "Green"],
    intensity: 3,
    profile: ["Fresh Fruit", "Soft Florals", "Clean Woods"],
    perfectFor: ["Bathrooms", "Vacation Homes", "Airbnb", "Entryways", "Hospitality Spaces"],
    notes: {
      top: ["Melon", "Peach", "Apple"],
      heart: ["Mimosa", "Tuberose", "Freesia", "Lily of the Valley"],
      base: ["Sandalwood", "Musk", "Moss"],
    },
    notesShort: "melon · tuberose · sandalwood",
    description: "Fresh. Relaxing. Inviting.",
    longDescription:
      "Inspired by the effortless calm of a coastal resort, this fragrance fills the room with bright fruits, soft florals, and a clean woody finish.",
    inspiration: { line: "Salt on the windowsill, linen drying, the sea two streets away.", caption: "Coastal Retreat — the open window", tint: "linear-gradient(135deg, rgba(120,160,170,0.35), rgba(240,240,235,0.12))" },
    price: 79,
    sizes: [
      { label: "8 oz", price: 79 },
      { label: "16 oz", price: 120 },
    ],
    image: aironeNo4Asset.url,
    gallery: [aironeNo4Asset.url],
  },

  // ─────────── THE SYSTEM — DIFFUSERS ───────────
  {
    slug: "airone-essential",
    name: "Aironé Essential",
    category: "diffusers",
    line: "system",
    type: "Personal Nebulizing Diffuser",
    family: [],
    spaces: ["Bedroom", "Bathroom", "Entryway"],
    recommendedSize: "8 oz",
    tankMl: 400,
    intensity: 2,
    preOrder: true,
    perfectFor: ["Bedrooms", "Studies", "Personal Spaces"],
    notes: { top: [], heart: [], base: [] },
    notesShort: "compact · waterless · personal",
    description: "Compact, waterless scent diffuser for personal spaces.",
    longDescription:
      "A discreet nebulizing diffuser engineered for bedrooms, studies, and intimate spaces. Cold-air diffusion preserves the integrity of every note. The built-in scent tank holds 400 ml.",
    price: 99,
    sizes: [{ label: "Essential", price: 99 }],
    image: diffJd116,
    gallery: [diffJd116],
  },
  {
    slug: "airone-studio",
    name: "Aironé Studio",
    category: "diffusers",
    line: "system",
    type: "Desktop Diffuser",
    family: [],
    spaces: ["Bedroom", "Entryway", "Lobby"],
    recommendedSize: "8 oz",
    tankMl: 120,
    intensity: 3,
    perfectFor: ["Home Offices", "Studios", "Retail Counters"],
    notes: { top: [], heart: [], base: [] },
    notesShort: "desktop · precision atomization",
    description: "Refined desktop diffuser with precision atomization.",
    longDescription:
      "A marble-faced desktop unit. Whisper-silent operation with precise atomization for rooms up to 800 sq ft. The built-in scent tank holds 120 ml.",
    price: 129,
    sizes: [{ label: "Studio", price: 129 }],
    image: diffJ326,
    gallery: [diffJ326],
  },
  {
    slug: "airone-home",
    name: "Aironé Home",
    category: "diffusers",
    line: "system",
    type: "Whole-Home HVAC Diffuser",
    family: [],
    spaces: ["HVAC", "Bedroom", "Bathroom"],
    recommendedSize: "16 oz",
    tankMl: 1000,
    intensity: 5,
    preOrder: true,
    perfectFor: ["Whole-Home Scenting", "Residential HVAC"],
    notes: { top: [], heart: [], base: [] },
    notesShort: "HVAC · whole-home · high performance",
    description: "High performance HVAC scent system for the whole home.",
    longDescription:
      "Connects directly to residential HVAC ductwork for uniform diffusion across the entire home — up to 8,000 sq ft. The built-in scent tank holds 1,000 ml.",
    price: 299,
    sizes: [{ label: "Home", price: 299 }],

    image: diffJh333l,
    gallery: [diffJh333l],
  },
  {
    slug: "airone-estate",
    name: "Aironé Estate",
    category: "diffusers",
    line: "system",
    type: "Lobby & Estate Aroma Tower",
    family: [],
    spaces: ["Lobby", "Entryway", "HVAC"],
    recommendedSize: "16 oz",
    tankMl: 1000,
    intensity: 4,
    perfectFor: ["Grand Entryways", "Estates", "Hotel Lobbies"],
    notes: { top: [], heart: [], base: [] },
    notesShort: "floor-standing · estate · lobby",
    description: "Floor-standing aroma tower for estates and grand entryways.",
    longDescription:
      "A floor-standing tower built for estates, hotel lobbies, showrooms, and grand entryways. Coverage up to 3,000 sq ft. The built-in scent tank holds 1,000 ml.",
    price: 349,
    sizes: [{ label: "Estate", price: 349 }],

    image: diffJ316,
    gallery: [diffJ316],
  },
];

/** Fragrance refill bottle sizes map to the systems they refill. */
export const SIZE_TO_SYSTEMS: Record<string, string[]> = {
  "8 oz": ["airone-essential", "airone-studio"],
  "16 oz": ["airone-home", "airone-estate"],
};

export const getSystemsForSize = (sizeLabel: string) =>
  products.filter((p) => (SIZE_TO_SYSTEMS[sizeLabel] ?? []).includes(p.slug));

export const getFragrancesForSystem = (slug: string) => {
  const sys = products.find((p) => p.slug === slug);
  const size = sys?.recommendedSize ?? "8 oz";
  return products
    .filter((p) => p.category === "tracks" && !p.hidden)
    .map((p) => ({ product: p, size: p.sizes.find((s) => s.label === size) ?? p.sizes[0] }));
};

/** Products that are sold out but purchasable now as a pre-order. */
export const PRE_ORDER_SLUGS = products.filter((p) => p.preOrder).map((p) => p.slug);

/** Copy shown wherever a pre-order item appears. */
export const PRE_ORDER_NOTE =
  "Pre-order — paid today, ships as soon as it is back in stock.";

/** Matches a Stripe line description back to a pre-order product name. */
export const isPreOrderDescription = (description: string) =>
  products.some((p) => p.preOrder && description.toLowerCase().includes(p.name.toLowerCase()));

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getProductsByCategory = (cat: ProductCategory) =>
  products.filter((p) => p.category === cat && !p.hidden);

export const journalArticles = [
  {
    slug: "scent-as-architecture",
    title: "Scent as architecture",
    date: "March 2026",
    image: "/journal-1",
  },
  {
    slug: "the-vetiver-question",
    title: "The vetiver question",
    date: "February 2026",
    image: "/journal-2",
  },
  {
    slug: "an-introduction-to-pouring",
    title: "An introduction to pouring",
    date: "January 2026",
    image: "/journal-3",
  },
];
