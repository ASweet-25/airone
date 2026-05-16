import scentVetiver from "@/assets/scent-vetiver.jpg";
import scentAmberDiffuser from "@/assets/scent-amber-diffuser.jpg";
import scentCandle from "@/assets/scent-candle.jpg";
import scentOil from "@/assets/scent-oil.jpg";
import scentCedarDiffuser from "@/assets/scent-cedar-diffuser.jpg";
import scentJasmine from "@/assets/scent-jasmine.jpg";
import scentHandcream from "@/assets/scent-handcream.jpg";
import scentDiscovery from "@/assets/scent-discovery.jpg";
import diffJd116 from "@/assets/diffuser-jd116.jpg";
import diffJ326 from "@/assets/diffuser-j326.jpg";
import diffJ316 from "@/assets/diffuser-j316.jpg";
import diffJh333l from "@/assets/diffuser-jh333l.jpg";
import diffSj300f from "@/assets/diffuser-sj300f.png";
import diffSj5000 from "@/assets/diffuser-sj5000.png";

export type ScentFamily = "Citrus" | "Woody" | "Floral" | "Green" | "Oriental" | "Gourmand";
export type ProductCategory = "diffusers" | "scents" | "home-body" | "gift-sets";

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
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
}

export const products: Product[] = [
  {
    slug: "airone-vetiver-50",
    name: "Vetiver Quiet",
    category: "scents",
    type: "Eau de Parfum",
    family: ["Woody", "Green"],
    intensity: 3,
    notes: {
      top: ["Bergamot", "Pink Pepper"],
      heart: ["Iris", "Violet Leaf"],
      base: ["Vetiver", "Cedarwood", "Vanilla"],
    },
    notesShort: "bergamot · vetiver · cedarwood",
    description: "A composition built on Haitian vetiver and quiet cedar.",
    longDescription:
      "Vetiver Quiet is an exercise in restraint. Bergamot opens cool and bright before settling into a heart of iris and violet leaf. The base — Haitian vetiver, Atlas cedar, a whisper of vanilla — lingers like an empty room after rain.",
    price: 220,
    sizes: [
      { label: "50ml", price: 220 },
      { label: "100ml", price: 320 },
      { label: "200ml", price: 540 },
    ],
    image: scentVetiver,
    gallery: [scentVetiver, scentJasmine, scentOil, scentCandle],
  },
  {
    slug: "amber-room-diffuser",
    name: "Amber Room",
    category: "diffusers",
    type: "Reed Diffuser",
    family: ["Oriental", "Woody"],
    intensity: 4,
    notes: {
      top: ["Saffron", "Cardamom"],
      heart: ["Amber", "Rose Absolute"],
      base: ["Sandalwood", "Benzoin"],
    },
    notesShort: "saffron · amber · sandalwood",
    description: "A reed diffuser for rooms that hold conversation.",
    longDescription: "Amber, sandalwood, and a single thread of saffron. Burns slow, fills wide.",
    price: 145,
    sizes: [
      { label: "200ml", price: 145 },
      { label: "500ml", price: 280 },
    ],
    image: scentAmberDiffuser,
    gallery: [scentAmberDiffuser, scentCedarDiffuser, scentCandle, scentVetiver],
  },
  {
    slug: "linen-light-candle",
    name: "Linen Light",
    category: "scents",
    type: "Hand-poured Candle",
    family: ["Green", "Floral"],
    intensity: 2,
    notes: {
      top: ["White Tea", "Cucumber"],
      heart: ["Lily of the Valley", "Linen Accord"],
      base: ["White Musk", "Soft Wood"],
    },
    notesShort: "white tea · linen · soft musk",
    description: "Air-dried linen and white tea, in soy and coconut wax.",
    longDescription: "Hand-poured in small batches. 60 hour burn.",
    price: 95,
    sizes: [
      { label: "240g", price: 95 },
      { label: "1.2kg", price: 280 },
    ],
    image: scentCandle,
    gallery: [scentCandle, scentVetiver, scentAmberDiffuser, scentJasmine],
  },
  {
    slug: "ember-oil-roll",
    name: "Ember Oil",
    category: "scents",
    type: "Perfume Oil",
    family: ["Oriental", "Gourmand"],
    intensity: 5,
    notes: {
      top: ["Black Pepper"],
      heart: ["Tobacco Leaf", "Tonka"],
      base: ["Oud", "Leather", "Vanilla"],
    },
    notesShort: "tobacco · oud · vanilla",
    description: "A roll-on oil with the warmth of a closed room in winter.",
    longDescription: "Concentrated, jojoba-based. Apply to pulse points.",
    price: 180,
    sizes: [
      { label: "10ml", price: 180 },
      { label: "30ml", price: 420 },
    ],
    image: scentOil,
    gallery: [scentOil, scentVetiver, scentAmberDiffuser, scentCandle],
  },
  {
    slug: "stone-hand-cream",
    name: "Stone Hand Cream",
    category: "home-body",
    type: "Hand Cream",
    family: ["Green"],
    intensity: 1,
    notes: {
      top: ["Mint"],
      heart: ["Fig Leaf"],
      base: ["Soft Wood"],
    },
    notesShort: "fig leaf · mint · soft wood",
    description: "Shea and rice bran for working hands.",
    longDescription: "Absorbs without residue.",
    price: 38,
    sizes: [{ label: "75ml", price: 38 }],
    image: scentHandcream,
    gallery: [scentHandcream],
  },
  {
    slug: "cedar-fog-diffuser",
    name: "Cedar Fog",
    category: "diffusers",
    type: "Reed Diffuser",
    family: ["Woody"],
    intensity: 3,
    notes: { top: ["Juniper"], heart: ["Cypress"], base: ["Cedarwood", "Vetiver"] },
    notesShort: "juniper · cypress · cedar",
    description: "Cold mountain air, condensed.",
    longDescription: "Slow-release reeds in amber glass.",
    price: 145,
    sizes: [{ label: "200ml", price: 145 }],
    image: scentCedarDiffuser,
    gallery: [scentCedarDiffuser],
  },
  {
    slug: "jasmine-hour-edp",
    name: "Jasmine Hour",
    category: "scents",
    type: "Eau de Parfum",
    family: ["Floral"],
    intensity: 4,
    notes: { top: ["Neroli"], heart: ["Jasmine Sambac"], base: ["White Musk", "Sandalwood"] },
    notesShort: "neroli · jasmine · musk",
    description: "Night-blooming jasmine, picked at dawn.",
    longDescription: "A soliflore study.",
    price: 240,
    sizes: [
      { label: "50ml", price: 240 },
      { label: "100ml", price: 360 },
    ],
    image: scentJasmine,
    gallery: [scentJasmine],
  },
  {
    slug: "the-discovery-set",
    name: "The Discovery Set",
    category: "gift-sets",
    type: "Gift Set",
    family: ["Woody", "Floral", "Citrus"],
    intensity: 3,
    notes: { top: [], heart: [], base: [] },
    notesShort: "five 2ml vials · the house",
    description: "Five 2ml vials, the full house.",
    longDescription: "An introduction.",
    price: 48,
    sizes: [{ label: "5 × 2ml", price: 48 }],
    image: scentDiscovery,
    gallery: [scentDiscovery],
  },
  {
    slug: "j-d116",
    name: "Portable Nebulizing Diffuser",
    category: "diffusers",
    type: "J-D116 · Residential",
    family: ["Woody"],
    intensity: 2,
    notes: { top: [], heart: [], base: [] },
    notesShort: "compact · waterless · personal",
    description: "Compact, waterless scent diffuser for personal spaces.",
    longDescription: "A discreet nebulizing diffuser engineered for bedrooms, studies, and intimate spaces. Cold-air diffusion preserves the integrity of every note.",
    price: 149,
    sizes: [{ label: "J-D116", price: 149 }],
    image: diffJd116,
    gallery: [diffJd116],
  },
  {
    slug: "j326",
    name: "Desktop Diffuser",
    category: "diffusers",
    type: "J326 · Residential",
    family: ["Woody"],
    intensity: 3,
    notes: { top: [], heart: [], base: [] },
    notesShort: "desktop · precision atomization",
    description: "Refined desktop diffuser with precision atomization.",
    longDescription: "A marble-faced desktop unit. Whisper-silent operation with precise atomization for rooms up to 800 sq ft.",
    price: 159,
    sizes: [{ label: "J326", price: 159 }],
    image: diffJ326,
    gallery: [diffJ326],
  },
  {
    slug: "j316",
    name: "Lobby Aroma Tower",
    category: "diffusers",
    type: "J316 · Residential / Commercial",
    family: ["Woody"],
    intensity: 4,
    notes: { top: [], heart: [], base: [] },
    notesShort: "tower · lobby · floor-standing",
    description: "Premium lobby style aroma tower.",
    longDescription: "A floor-standing tower built for hotel lobbies, showrooms, and grand entryways. Coverage up to 3,000 sq ft.",
    price: 329,
    sizes: [{ label: "J316", price: 329 }],
    image: diffJ316,
    gallery: [diffJ316],
  },
  {
    slug: "j-h333l",
    name: "Commercial HVAC Aroma Diffuser",
    category: "diffusers",
    type: "J-H333L · Commercial",
    family: ["Woody"],
    intensity: 5,
    notes: { top: [], heart: [], base: [] },
    notesShort: "HVAC · commercial · high performance",
    description: "High performance HVAC scent system.",
    longDescription: "Connects directly to HVAC ductwork for uniform diffusion across commercial spaces up to 8,000 sq ft.",
    price: 449,
    sizes: [{ label: "J-H333L", price: 449 }],
    image: diffJh333l,
    gallery: [diffJh333l],
  },
  {
    slug: "sj300f",
    name: "Industrial Scent Diffusion System",
    category: "diffusers",
    type: "SJ300F V3.0 · Commercial",
    family: ["Woody"],
    intensity: 5,
    notes: { top: [], heart: [], base: [] },
    notesShort: "industrial · grade · large venue",
    description: "Industrial-grade scent diffusion system.",
    longDescription: "Engineered for large-scale venues — retail, hospitality, and event spaces up to 15,000 sq ft.",
    price: 749,
    sizes: [{ label: "SJ300F V3.0", price: 749 }],
    image: diffSj300f,
    gallery: [diffSj300f],
  },
  {
    slug: "sj5000",
    name: "Dual Reservoir HVAC Scent System",
    category: "diffusers",
    type: "SJ5000 · Commercial",
    family: ["Woody"],
    intensity: 5,
    notes: { top: [], heart: [], base: [] },
    notesShort: "dual reservoir · HVAC · 20K sq ft",
    description: "Large scale HVAC scenting with dual reservoirs.",
    longDescription: "The flagship system. Dual reservoirs and precision airflow control for environments up to 20,000 sq ft.",
    price: 1099,
    sizes: [{ label: "SJ5000", price: 1099 }],
    image: diffSj5000,
    gallery: [diffSj5000],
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
