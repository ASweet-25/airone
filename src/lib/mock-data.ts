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
import diffSj300f from "@/assets/diffuser-sj300f.jpg";
import diffSj5000 from "@/assets/diffuser-sj5000.jpg";

export type ScentFamily = "Citrus" | "Woody" | "Floral" | "Green" | "Oriental" | "Gourmand";
export type ProductCategory =
  | "tracks"
  | "genres"
  | "features"
  | "diffusers"
  | "gift-sets";
export type ProductLine = "collection" | "essentials" | "features" | "system" | "gift";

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
  trackNumber?: string; // I, II, III, IV
  genre?: string; // HOUSE, LOFI, etc.
  collaborator?: string; // For Features
  mood?: string; // One-line atmosphere
}

export const products: Product[] = [
  // ─────────── COLLECTION / TRACKS ───────────
  {
    slug: "track-i",
    name: "TRACK I",
    category: "tracks",
    line: "collection",
    trackNumber: "I",
    mood: "Opening chord — a room before the first guest arrives.",
    type: "Signature Composition · Eau de Parfum",
    family: ["Woody", "Green"],
    intensity: 3,
    notes: {
      top: ["Bergamot", "Pink Pepper"],
      heart: ["Iris", "Violet Leaf"],
      base: ["Vetiver", "Atlas Cedar", "Vanilla"],
    },
    notesShort: "bergamot · iris · vetiver",
    description: "The opening track. Cool, considered, architectural.",
    longDescription:
      "TRACK I is the first composition in the AIRONÉ Collection — a study in restraint. Cold bergamot meets iris and violet leaf, settling into Haitian vetiver. The scent of an empty gallery before the doors open.",
    price: 240,
    sizes: [
      { label: "50ml", price: 240 },
      { label: "100ml", price: 360 },
    ],
    image: scentVetiver,
    gallery: [scentVetiver, scentOil, scentCandle, scentJasmine],
  },
  {
    slug: "track-ii",
    name: "TRACK II",
    category: "tracks",
    line: "collection",
    trackNumber: "II",
    mood: "Slow movement — amber light on a late hour.",
    type: "Signature Composition · Eau de Parfum",
    family: ["Oriental", "Gourmand"],
    intensity: 5,
    notes: {
      top: ["Black Pepper", "Saffron"],
      heart: ["Tobacco Leaf", "Tonka"],
      base: ["Oud", "Leather", "Vanilla"],
    },
    notesShort: "tobacco · oud · vanilla",
    description: "The slow movement. Warm, smoked, intimate.",
    longDescription:
      "TRACK II descends. Black pepper opens to tobacco and tonka before resolving in oud and aged leather. The scent of a closed room in winter, lit by a single lamp.",
    price: 280,
    sizes: [
      { label: "50ml", price: 280 },
      { label: "100ml", price: 420 },
    ],
    image: scentOil,
    gallery: [scentOil, scentAmberDiffuser, scentVetiver],
  },
  {
    slug: "track-iii",
    name: "TRACK III",
    category: "tracks",
    line: "collection",
    trackNumber: "III",
    mood: "Bridge — white linen, dawn, an open window.",
    type: "Signature Composition · Eau de Parfum",
    family: ["Floral", "Green"],
    intensity: 3,
    notes: {
      top: ["Neroli", "White Tea"],
      heart: ["Jasmine Sambac", "Linen Accord"],
      base: ["White Musk", "Sandalwood"],
    },
    notesShort: "neroli · jasmine · soft musk",
    description: "The bridge. Bright, airy, suspended.",
    longDescription:
      "TRACK III is a soliflore study turned wide open. Neroli and white tea give way to night-blooming jasmine. A linen accord and soft musk hold the note.",
    price: 260,
    sizes: [
      { label: "50ml", price: 260 },
      { label: "100ml", price: 390 },
    ],
    image: scentJasmine,
    gallery: [scentJasmine, scentCandle, scentVetiver],
  },
  {
    slug: "track-iv",
    name: "TRACK IV",
    category: "tracks",
    line: "collection",
    trackNumber: "IV",
    mood: "Closing chord — the room after the music ends.",
    type: "Signature Composition · Eau de Parfum",
    family: ["Woody", "Oriental"],
    intensity: 4,
    notes: {
      top: ["Pink Pepper", "Cardamom"],
      heart: ["Cedarwood", "Smoked Iris"],
      base: ["Sandalwood", "Amber", "Vetiver"],
    },
    notesShort: "cedar · smoked iris · amber",
    description: "The closing chord. Resonant, lingering, quiet.",
    longDescription:
      "TRACK IV is the final composition — the long resolution. Cedar and smoked iris settle into amber and sandalwood. It is what a room sounds like after the music ends.",
    price: 320,
    sizes: [
      { label: "50ml", price: 320 },
      { label: "100ml", price: 480 },
    ],
    image: scentCedarDiffuser,
    gallery: [scentCedarDiffuser, scentAmberDiffuser, scentVetiver],
  },

  // ─────────── ESSENTIALS / GENRES ───────────
  {
    slug: "genre-house",
    name: "HOUSE",
    category: "genres",
    line: "essentials",
    genre: "HOUSE",
    mood: "Movement. Citrus, energy, the first hour of a Friday.",
    type: "Atmosphere Diffusion · Genre Series",
    family: ["Citrus", "Green"],
    intensity: 4,
    notes: {
      top: ["Grapefruit", "Bergamot"],
      heart: ["Ginger", "Basil"],
      base: ["White Musk", "Cedar"],
    },
    notesShort: "grapefruit · ginger · cedar",
    description: "Kinetic citrus. For entryways, kitchens, and mornings.",
    longDescription:
      "HOUSE is the rhythm scent — sharp grapefruit and ginger over a cedar pulse. Built for the rooms where the day begins.",
    price: 140,
    sizes: [
      { label: "200ml", price: 140 },
      { label: "500ml", price: 280 },
    ],
    image: scentCedarDiffuser,
    gallery: [scentCedarDiffuser, scentVetiver],
  },
  {
    slug: "genre-lofi",
    name: "LOFI",
    category: "genres",
    line: "essentials",
    genre: "LOFI",
    mood: "Soft static. Bedrooms, rainy windows, slow afternoons.",
    type: "Atmosphere Diffusion · Genre Series",
    family: ["Woody", "Gourmand"],
    intensity: 2,
    notes: {
      top: ["Bergamot"],
      heart: ["Cashmere Wood", "Tonka"],
      base: ["Vanilla", "White Musk"],
    },
    notesShort: "cashmere wood · tonka · vanilla",
    description: "Warm, low-fidelity comfort. The bedroom scent.",
    longDescription:
      "LOFI is a hush — cashmere wood, tonka, soft vanilla. The fragrance equivalent of a worn record and an unmade bed.",
    price: 140,
    sizes: [
      { label: "200ml", price: 140 },
      { label: "500ml", price: 280 },
    ],
    image: scentCandle,
    gallery: [scentCandle, scentHandcream],
  },
  {
    slug: "genre-soul",
    name: "SOUL",
    category: "genres",
    line: "essentials",
    genre: "SOUL",
    mood: "Velvet. Living rooms, brass, the hour after dinner.",
    type: "Atmosphere Diffusion · Genre Series",
    family: ["Floral", "Oriental"],
    intensity: 4,
    notes: {
      top: ["Saffron", "Plum"],
      heart: ["Rose Absolute", "Iris"],
      base: ["Sandalwood", "Amber"],
    },
    notesShort: "rose · saffron · amber",
    description: "Velvet rose and warm amber. For rooms that hold people.",
    longDescription:
      "SOUL is the velvet scent — plum and saffron, rose absolute, a long amber base. Made for the rooms where conversation happens.",
    price: 160,
    sizes: [
      { label: "200ml", price: 160 },
      { label: "500ml", price: 320 },
    ],
    image: scentJasmine,
    gallery: [scentJasmine, scentAmberDiffuser],
  },
  {
    slug: "genre-noir",
    name: "NOIR",
    category: "genres",
    line: "essentials",
    genre: "NOIR",
    mood: "Smoke. Studies, leather, the room at midnight.",
    type: "Atmosphere Diffusion · Genre Series",
    family: ["Woody", "Oriental"],
    intensity: 5,
    notes: {
      top: ["Black Pepper"],
      heart: ["Smoked Leather", "Oud"],
      base: ["Vetiver", "Patchouli"],
    },
    notesShort: "leather · oud · vetiver",
    description: "Dark, smoked, architectural. The study scent.",
    longDescription:
      "NOIR is the late scent — smoked leather and oud over vetiver. Cinematic and low-lit, built for studies, libraries, and the long hour.",
    price: 180,
    sizes: [
      { label: "200ml", price: 180 },
      { label: "500ml", price: 360 },
    ],
    image: scentAmberDiffuser,
    gallery: [scentAmberDiffuser, scentOil],
  },
  {
    slug: "genre-ambient",
    name: "AMBIENT",
    category: "genres",
    line: "essentials",
    genre: "AMBIENT",
    mood: "Air. Studios, white walls, the room that lets you think.",
    type: "Atmosphere Diffusion · Genre Series",
    family: ["Green", "Floral"],
    intensity: 2,
    notes: {
      top: ["White Tea", "Cucumber"],
      heart: ["Lily of the Valley", "Linen"],
      base: ["White Musk", "Soft Wood"],
    },
    notesShort: "white tea · linen · soft musk",
    description: "Air-dried linen and white tea. For workspaces.",
    longDescription:
      "AMBIENT is the breathing scent — white tea, linen, soft musk. The fragrance of a studio with the windows open.",
    price: 120,
    sizes: [
      { label: "200ml", price: 120 },
      { label: "500ml", price: 240 },
    ],
    image: scentVetiver,
    gallery: [scentVetiver, scentCandle],
  },
  {
    slug: "genre-vinyl",
    name: "VINYL",
    category: "genres",
    line: "essentials",
    genre: "VINYL",
    mood: "Warm grain. Hallways, wood floors, the welcome.",
    type: "Atmosphere Diffusion · Genre Series",
    family: ["Woody", "Gourmand"],
    intensity: 3,
    notes: {
      top: ["Cardamom"],
      heart: ["Fig", "Cedar"],
      base: ["Vetiver", "Amber"],
    },
    notesShort: "fig · cedar · amber",
    description: "Warm wood and amber grain. The hallway scent.",
    longDescription:
      "VINYL is the entryway scent — fig and cedar over warm amber. A welcome you can smell from the door.",
    price: 150,
    sizes: [
      { label: "200ml", price: 150 },
      { label: "500ml", price: 300 },
    ],
    image: scentOil,
    gallery: [scentOil, scentCedarDiffuser],
  },

  // ─────────── FEATURES ───────────
  {
    slug: "feature-rouge-royale",
    name: "Rouge Royale",
    category: "features",
    line: "features",
    collaborator: "Maison Léon, Paris",
    mood: "A featured release — Parisian rose and red fruit.",
    type: "Featured Release · Eau de Parfum",
    family: ["Floral", "Oriental"],
    intensity: 4,
    notes: {
      top: ["Raspberry", "Pink Pepper"],
      heart: ["Bulgarian Rose", "Peony"],
      base: ["Patchouli", "Amber"],
    },
    notesShort: "rose · raspberry · amber",
    description: "A collaborative release with Maison Léon, Paris.",
    longDescription:
      "Rouge Royale is the inaugural Feature — composed in collaboration with Maison Léon of Paris. A modern rose built on red fruit and warm amber.",
    price: 220,
    sizes: [
      { label: "50ml", price: 220 },
      { label: "100ml", price: 340 },
    ],
    image: scentJasmine,
    gallery: [scentJasmine, scentAmberDiffuser],
  },
  {
    slug: "feature-white-tea",
    name: "White Tea",
    category: "features",
    line: "features",
    collaborator: "Studio Aoki, Kyoto",
    mood: "A featured release — steamed leaves, soft wood, morning.",
    type: "Featured Release · Diffusion Oil",
    family: ["Green", "Floral"],
    intensity: 2,
    notes: {
      top: ["White Tea", "Yuzu"],
      heart: ["Green Tea Leaf", "Bamboo"],
      base: ["Hinoki", "White Musk"],
    },
    notesShort: "white tea · bamboo · hinoki",
    description: "A meditative release with Studio Aoki, Kyoto.",
    longDescription:
      "White Tea is a quiet Feature — composed with Studio Aoki of Kyoto. Steamed tea leaves, bamboo, and hinoki wood.",
    price: 130,
    sizes: [
      { label: "200ml", price: 130 },
      { label: "500ml", price: 260 },
    ],
    image: scentVetiver,
    gallery: [scentVetiver, scentCandle],
  },
  {
    slug: "feature-capri-sunrise",
    name: "Capri Sunrise",
    category: "features",
    line: "features",
    collaborator: "Atelier Costa, Naples",
    mood: "A featured release — Mediterranean citrus at first light.",
    type: "Featured Release · Eau de Parfum",
    family: ["Citrus", "Floral"],
    intensity: 3,
    notes: {
      top: ["Sicilian Bergamot", "Mandarin"],
      heart: ["Orange Blossom", "Neroli"],
      base: ["White Musk", "Cedar"],
    },
    notesShort: "bergamot · orange blossom · musk",
    description: "A coastal release with Atelier Costa, Naples.",
    longDescription:
      "Capri Sunrise is a Mediterranean Feature — composed with Atelier Costa of Naples. Sicilian bergamot, orange blossom, soft musk.",
    price: 95,
    sizes: [
      { label: "50ml", price: 95 },
      { label: "100ml", price: 150 },
    ],
    image: scentHandcream,
    gallery: [scentHandcream, scentVetiver],
  },
  {
    slug: "feature-luxury-hotel",
    name: "Luxury Hotel",
    category: "features",
    line: "features",
    collaborator: "The Maison Group",
    mood: "A featured release — the lobby of a hotel you remember.",
    type: "Featured Release · Diffusion Oil",
    family: ["Woody", "Oriental"],
    intensity: 4,
    notes: {
      top: ["Bergamot", "Black Tea"],
      heart: ["Iris", "Leather Accord"],
      base: ["Sandalwood", "Amber", "Musk"],
    },
    notesShort: "iris · leather · amber",
    description: "A hospitality release with The Maison Group.",
    longDescription:
      "Luxury Hotel is a hospitality-grade Feature — composed for the lobbies of partner hotels. Black tea, iris, leather, a long amber base.",
    price: 180,
    sizes: [
      { label: "200ml", price: 180 },
      { label: "500ml", price: 360 },
      { label: "1L", price: 640 },
    ],
    image: scentAmberDiffuser,
    gallery: [scentAmberDiffuser, scentOil],
  },

  // ─────────── DIFFUSERS / THE SYSTEM (hardware) ───────────
  {
    slug: "j-d116",
    name: "J-D116",
    category: "diffusers",
    line: "system",
    type: "Personal Nebulizing Diffuser",
    family: ["Woody"],
    intensity: 2,
    notes: { top: [], heart: [], base: [] },
    notesShort: "compact · waterless · personal",
    description: "Compact, waterless scent diffuser for personal spaces.",
    longDescription:
      "A discreet nebulizing diffuser engineered for bedrooms, studies, and intimate spaces. Cold-air diffusion preserves the integrity of every note.",
    price: 149,
    sizes: [{ label: "J-D116", price: 149 }],
    image: diffJd116,
    gallery: [diffJd116],
  },
  {
    slug: "j326",
    name: "J326",
    category: "diffusers",
    line: "system",
    type: "Desktop Diffuser",
    family: ["Woody"],
    intensity: 3,
    notes: { top: [], heart: [], base: [] },
    notesShort: "desktop · precision atomization",
    description: "Refined desktop diffuser with precision atomization.",
    longDescription:
      "A marble-faced desktop unit. Whisper-silent operation with precise atomization for rooms up to 800 sq ft.",
    price: 159,
    sizes: [{ label: "J326", price: 159 }],
    image: diffJ326,
    gallery: [diffJ326],
  },
  {
    slug: "j316",
    name: "J316",
    category: "diffusers",
    line: "system",
    type: "Lobby Aroma Tower",
    family: ["Woody"],
    intensity: 4,
    notes: { top: [], heart: [], base: [] },
    notesShort: "tower · lobby · floor-standing",
    description: "Premium lobby style aroma tower.",
    longDescription:
      "A floor-standing tower built for hotel lobbies, showrooms, and grand entryways. Coverage up to 3,000 sq ft.",
    price: 329,
    sizes: [{ label: "J316", price: 329 }],
    image: diffJ316,
    gallery: [diffJ316],
  },
  {
    slug: "j-h333l",
    name: "J-H333L",
    category: "diffusers",
    line: "system",
    type: "Commercial HVAC Diffuser",
    family: ["Woody"],
    intensity: 5,
    notes: { top: [], heart: [], base: [] },
    notesShort: "HVAC · commercial · high performance",
    description: "High performance HVAC scent system.",
    longDescription:
      "Connects directly to HVAC ductwork for uniform diffusion across commercial spaces up to 8,000 sq ft.",
    price: 449,
    sizes: [{ label: "J-H333L", price: 449 }],
    image: diffJh333l,
    gallery: [diffJh333l],
  },
  {
    slug: "sj300f",
    name: "SJ300F",
    category: "diffusers",
    line: "system",
    type: "Industrial Scent Diffusion System",
    family: ["Woody"],
    intensity: 5,
    notes: { top: [], heart: [], base: [] },
    notesShort: "industrial · grade · large venue",
    description: "Industrial-grade scent diffusion system.",
    longDescription:
      "Engineered for large-scale venues — retail, hospitality, and event spaces up to 15,000 sq ft.",
    price: 749,
    sizes: [{ label: "SJ300F V3.0", price: 749 }],
    image: diffSj300f,
    gallery: [diffSj300f],
  },
  {
    slug: "sj5000",
    name: "SJ5000",
    category: "diffusers",
    line: "system",
    type: "Dual Reservoir HVAC System",
    family: ["Woody"],
    intensity: 5,
    notes: { top: [], heart: [], base: [] },
    notesShort: "dual reservoir · HVAC · 20K sq ft",
    description: "Large scale HVAC scenting with dual reservoirs.",
    longDescription:
      "The flagship system. Dual reservoirs and precision airflow control for environments up to 20,000 sq ft.",
    price: 1099,
    sizes: [{ label: "SJ5000", price: 1099 }],
    image: diffSj5000,
    gallery: [diffSj5000],
  },

  // ─────────── GIFT SETS ───────────
  {
    slug: "the-track-sampler",
    name: "The Track Sampler",
    category: "gift-sets",
    line: "gift",
    type: "Discovery Set · Tracks I–IV",
    family: ["Woody", "Floral", "Oriental"],
    intensity: 3,
    notes: { top: [], heart: [], base: [] },
    notesShort: "four 2ml vials · the collection",
    description: "The full Collection — four 2ml vials of Tracks I–IV.",
    longDescription:
      "An introduction to the AIRONÉ Collection. All four Tracks in 2ml travel vials, in an unbleached paper sleeve sealed with wax.",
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
