import scentVetiver from "@/assets/scent-vetiver.jpg";
import scentAmberDiffuser from "@/assets/scent-amber-diffuser.jpg";
import scentCandle from "@/assets/scent-candle.jpg";
import scentOil from "@/assets/scent-oil.jpg";
import scentCedarDiffuser from "@/assets/scent-cedar-diffuser.jpg";
import scentJasmine from "@/assets/scent-jasmine.jpg";
import scentHandcream from "@/assets/scent-handcream.jpg";
import scentDiscovery from "@/assets/scent-discovery.jpg";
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
export type ProductCategory =
  | "tracks"
  | "features"
  | "diffusers"
  | "gift-sets";
export type ProductLine = "signature" | "boutique" | "system" | "gift";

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
  collaborator?: string; // For Boutique
  modelCode?: string; // Legacy SKU for diffusers
  comingSoon?: boolean; // Show "Name coming soon" state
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
    type: "Signature Fragrance",
    family: ["Citrus", "Woody"],
    intensity: 3,
    profile: ["Bright Citrus", "Soft Leather", "Warm Woods"],
    perfectFor: ["Living Rooms", "Entryways", "Offices", "Open Concept Homes"],
    notes: {
      top: ["Orange", "Tropical Fruits", "Cardamom"],
      heart: ["Leather", "Violet", "Iris"],
      base: ["Vetiver", "Sandalwood", "Cedar"],
    },
    notesShort: "orange · leather · sandalwood",
    description: "Sophisticated. Effortlessly upscale.",
    longDescription:
      "Designed for those who want their home to feel like a modern boutique hotel — welcoming, refined, and unforgettable. Bright citrus opens onto soft leather and warm woods.",
    price: 240,
    sizes: [
      { label: "50ml", price: 240 },
      { label: "100ml", price: 360 },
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
    type: "Signature Fragrance",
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
    price: 260,
    sizes: [
      { label: "50ml", price: 260 },
      { label: "100ml", price: 390 },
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
    type: "Signature Fragrance",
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
    price: 280,
    sizes: [
      { label: "50ml", price: 280 },
      { label: "100ml", price: 420 },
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
    type: "Signature Fragrance",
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
    price: 220,
    sizes: [
      { label: "50ml", price: 220 },
      { label: "100ml", price: 330 },
    ],
    image: aironeNo4Asset.url,
    gallery: [aironeNo4Asset.url],
  },

  // ─────────── BOUTIQUE COLLECTION (Aroma Country collab) ───────────
  {
    slug: "boutique-no-01",
    name: "Boutique No. 01",
    numberLabel: "No. 01",
    tagline: "Name coming soon",
    category: "features",
    line: "boutique",
    collaborator: "Aroma Country",
    comingSoon: true,
    type: "Boutique Collection · In collaboration with Aroma Country",
    family: ["Woody"],
    intensity: 3,
    notes: { top: [], heart: [], base: [] },
    notesShort: "in development",
    description: "A forthcoming Boutique release with Aroma Country. Name to be announced.",
    longDescription:
      "The first of four Boutique compositions crafted in collaboration with Aroma Country. Name and full profile revealed at launch.",
    price: 220,
    sizes: [
      { label: "50ml", price: 220 },
      { label: "100ml", price: 340 },
    ],
    image: scentAmberDiffuser,
    gallery: [scentAmberDiffuser],
  },
  {
    slug: "boutique-no-02",
    name: "Boutique No. 02",
    numberLabel: "No. 02",
    tagline: "Name coming soon",
    category: "features",
    line: "boutique",
    collaborator: "Aroma Country",
    comingSoon: true,
    type: "Boutique Collection · In collaboration with Aroma Country",
    family: ["Floral"],
    intensity: 3,
    notes: { top: [], heart: [], base: [] },
    notesShort: "in development",
    description: "A forthcoming Boutique release with Aroma Country. Name to be announced.",
    longDescription:
      "The second Boutique composition in the Aroma Country series. Name and full profile revealed at launch.",
    price: 220,
    sizes: [
      { label: "50ml", price: 220 },
      { label: "100ml", price: 340 },
    ],
    image: scentJasmine,
    gallery: [scentJasmine],
  },
  {
    slug: "boutique-no-03",
    name: "Boutique No. 03",
    numberLabel: "No. 03",
    tagline: "Name coming soon",
    category: "features",
    line: "boutique",
    collaborator: "Aroma Country",
    comingSoon: true,
    type: "Boutique Collection · In collaboration with Aroma Country",
    family: ["Green"],
    intensity: 2,
    notes: { top: [], heart: [], base: [] },
    notesShort: "in development",
    description: "A forthcoming Boutique release with Aroma Country. Name to be announced.",
    longDescription:
      "The third Boutique composition in the Aroma Country series. Name and full profile revealed at launch.",
    price: 220,
    sizes: [
      { label: "50ml", price: 220 },
      { label: "100ml", price: 340 },
    ],
    image: scentVetiver,
    gallery: [scentVetiver],
  },
  {
    slug: "boutique-no-04",
    name: "Boutique No. 04",
    numberLabel: "No. 04",
    tagline: "Name coming soon",
    category: "features",
    line: "boutique",
    collaborator: "Aroma Country",
    comingSoon: true,
    type: "Boutique Collection · In collaboration with Aroma Country",
    family: ["Oriental"],
    intensity: 4,
    notes: { top: [], heart: [], base: [] },
    notesShort: "in development",
    description: "A forthcoming Boutique release with Aroma Country. Name to be announced.",
    longDescription:
      "The fourth Boutique composition in the Aroma Country series. Name and full profile revealed at launch.",
    price: 220,
    sizes: [
      { label: "50ml", price: 220 },
      { label: "100ml", price: 340 },
    ],
    image: scentOil,
    gallery: [scentOil],
  },

  // ─────────── THE SYSTEM — DIFFUSERS ───────────
  {
    slug: "airone-essential",
    name: "Aironé Essential",
    modelCode: "J-D116",
    category: "diffusers",
    line: "system",
    type: "Personal Nebulizing Diffuser",
    family: ["Woody"],
    intensity: 2,
    perfectFor: ["Bedrooms", "Studies", "Personal Spaces"],
    notes: { top: [], heart: [], base: [] },
    notesShort: "compact · waterless · personal",
    description: "Compact, waterless scent diffuser for personal spaces.",
    longDescription:
      "A discreet nebulizing diffuser engineered for bedrooms, studies, and intimate spaces. Cold-air diffusion preserves the integrity of every note.",
    price: 149,
    sizes: [{ label: "Essential", price: 149 }],
    image: diffJd116,
    gallery: [diffJd116],
  },
  {
    slug: "airone-studio",
    name: "Aironé Studio",
    modelCode: "J326",
    category: "diffusers",
    line: "system",
    type: "Desktop Diffuser",
    family: ["Woody"],
    intensity: 3,
    perfectFor: ["Home Offices", "Studios", "Retail Counters"],
    notes: { top: [], heart: [], base: [] },
    notesShort: "desktop · precision atomization",
    description: "Refined desktop diffuser with precision atomization.",
    longDescription:
      "A marble-faced desktop unit. Whisper-silent operation with precise atomization for rooms up to 800 sq ft.",
    price: 159,
    sizes: [{ label: "Studio", price: 159 }],
    image: diffJ326,
    gallery: [diffJ326],
  },
  {
    slug: "airone-home",
    name: "Aironé Home",
    modelCode: "H333L",
    category: "diffusers",
    line: "system",
    type: "Whole-Home HVAC Diffuser",
    family: ["Woody"],
    intensity: 5,
    perfectFor: ["Whole-Home Scenting", "Residential HVAC"],
    notes: { top: [], heart: [], base: [] },
    notesShort: "HVAC · whole-home · high performance",
    description: "High performance HVAC scent system for the whole home.",
    longDescription:
      "Connects directly to residential HVAC ductwork for uniform diffusion across the entire home — up to 8,000 sq ft.",
    price: 449,
    sizes: [{ label: "Home", price: 449 }],
    image: diffJh333l,
    gallery: [diffJh333l],
  },
  {
    slug: "airone-estate",
    name: "Aironé Estate",
    modelCode: "J316",
    category: "diffusers",
    line: "system",
    type: "Lobby & Estate Aroma Tower",
    family: ["Woody"],
    intensity: 4,
    perfectFor: ["Grand Entryways", "Estates", "Hotel Lobbies"],
    notes: { top: [], heart: [], base: [] },
    notesShort: "floor-standing · estate · lobby",
    description: "Floor-standing aroma tower for estates and grand entryways.",
    longDescription:
      "A floor-standing tower built for estates, hotel lobbies, showrooms, and grand entryways. Coverage up to 3,000 sq ft.",
    price: 329,
    sizes: [{ label: "Estate", price: 329 }],
    image: diffJ316,
    gallery: [diffJ316],
  },

  // ─────────── GIFT SETS ───────────
  {
    slug: "the-signature-sampler",
    name: "The Signature Sampler",
    category: "gift-sets",
    line: "gift",
    type: "Discovery Set · Aironé No. 1 – No. 4",
    family: ["Woody", "Floral", "Oriental"],
    intensity: 3,
    notes: { top: [], heart: [], base: [] },
    notesShort: "four 2ml vials · the signature line",
    description: "The full Signature line — four 2ml vials of Aironé No. 1 – No. 4.",
    longDescription:
      "An introduction to the Aironé Signature line. All four fragrances in 2ml travel vials, in an unbleached paper sleeve sealed with wax.",
    price: 48,
    sizes: [{ label: "4 × 2ml", price: 48 }],
    image: scentDiscovery,
    gallery: [scentDiscovery],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getProductsByCategory = (cat: ProductCategory) =>
  products.filter((p) => p.category === cat);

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
