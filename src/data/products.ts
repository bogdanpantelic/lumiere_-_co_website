import type { Product } from "../types/product";

export const products: Product[] = [
  {
    id: "amber-vetiver",
    slug: "amber-vetiver",
    name: "Amber & Vetiver",
    tagline: "Resinous amber, Haitian vetiver, black pepper",
    description:
      "Amber & Vetiver is our most enduring scent, and the one most often described by customers as the smell of feeling settled. Warm, resinous amber forms the base, rounded out by the distinctive earthiness of Haitian vetiver — smoky, woody, and grounding in a way that synthetic alternatives never are. A suggestion of black pepper in the top notes gives it an edge that stops it tipping into sweetness. This is a winter evening candle, a study candle, a candle for rooms where serious things happen.",
    scentNotes: {
      top: ["Black pepper"],
      heart: ["Haitian vetiver"],
      base: ["Amber"],
    },
    priceGbp: 52,
    image: "/images/products/product-amber-vetiver.jpg",
    imageAlt: "Amber & Vetiver candle on a stone shelf in soft light",
    gallery: [
      {
        src: "/images/products/product-amber-vetiver.jpg",
        alt: "Amber & Vetiver candle on a stone shelf in soft light",
      },
      {
        src: "/images/process/process-finished.jpg",
        alt: "A finished Lumière candle in gift packaging",
      },
      {
        src: "/images/story/product-collection-flat.jpg",
        alt: "Botanical candle collection arranged on linen",
      },
    ],
    scentFamily: "woody",
    intensity: "bold",
  },
  {
    id: "lavender-mist",
    slug: "lavender-mist",
    name: "Lavender Mist",
    tagline: "Drôme lavender, white musk, bergamot",
    description:
      "Lavender Mist is not the lavender you know from hotels and soap dispensers. Sourced from altitude-grown plants in the Drôme valley of southern France, this lavender has a clarity and slight camphor note that lifts it into something genuinely complex. We've paired it with a base of white musk and a whisper of bergamot, which keeps it fresh without making it citrus. It is the most calming thing we make, and also the most requested.",
    scentNotes: {
      top: ["Bergamot", "Lavender"],
      heart: ["Lavender"],
      base: ["White musk"],
    },
    priceGbp: 48,
    image: "/images/products/product-lavender-mist.jpg",
    imageAlt: "Lavender Mist candle beside dried lavender sprigs",
    gallery: [
      {
        src: "/images/products/product-lavender-mist.jpg",
        alt: "Lavender Mist candle beside dried lavender sprigs",
      },
      {
        src: "/images/story/ingredient-lavender.jpg",
        alt: "Fresh lavender bundled beside curing candles",
      },
      {
        src: "/images/story/story-atelier.jpg",
        alt: "The Bermondsey atelier work space",
      },
    ],
    scentFamily: "floral",
    intensity: "soft",
  },
  {
    id: "cedar-sage",
    slug: "cedar-sage",
    name: "Cedar & Sage",
    tagline: "Atlas cedarwood, dried sage, eucalyptus",
    description:
      "Cedar & Sage is for people who find most candles too soft. Atlas cedarwood — warm, slightly pencil-shaving dry, unmistakably real — anchors a scent that builds upward through dried sage and a top note of eucalyptus. There is something almost architectural about it, a scent that seems to clarify the space it inhabits rather than just perfume it. Particularly well suited to home offices, entrance halls, and anyone who finds florals overwhelming.",
    scentNotes: {
      top: ["Eucalyptus"],
      heart: ["Dried sage"],
      base: ["Atlas cedarwood"],
    },
    priceGbp: 50,
    image: "/images/products/product-cedar-sage.jpg",
    imageAlt: "Cedar & Sage candle with botanical props",
    gallery: [
      {
        src: "/images/products/product-cedar-sage.jpg",
        alt: "Cedar & Sage candle with botanical props",
      },
      {
        src: "/images/story/ingredient-cedarwood.jpg",
        alt: "Cedarwood botanicals prepared in the studio",
      },
      {
        src: "/images/process/process-pouring.jpg",
        alt: "Wax being poured by hand in the atelier",
      },
    ],
    scentFamily: "woody",
    intensity: "balanced",
  },
  {
    id: "rose-absolute",
    slug: "rose-absolute",
    name: "Rose Absolute",
    tagline: "Grasse rose absolute, oud, sandalwood",
    description:
      "Rose Absolute is the one we were most careful with. Rose is perhaps the most abused note in perfumery — cheapened, over-sweetened, stripped of the thing that makes it interesting. Ours is built around a genuine rose absolute, which means it contains the full spectrum of the flower rather than a single extracted compound. The result is a rose that smells like roses actually smell: layered, slightly green in the early stages of burning, deepening over time into something richer and more complex. Paired with oud and a base of sandalwood, it is one of the most grown-up things we make.",
    scentNotes: {
      top: ["Rose absolute"],
      heart: ["Oud"],
      base: ["Sandalwood"],
    },
    priceGbp: 56,
    image: "/images/products/product-collection-flat.jpg",
    imageAlt: "Rose Absolute candle in warm natural light",
    gallery: [
      {
        src: "/images/products/product-collection-flat.jpg",
        alt: "Rose Absolute candle in warm natural light",
      },
      {
        src: "/images/story/story-portrait.jpg",
        alt: "Élise Moreau in the Bermondsey studio",
      },
      {
        src: "/images/process/process-finished.jpg",
        alt: "A finished Lumière candle in gift packaging",
      },
    ],
    scentFamily: "floral",
    intensity: "balanced",
  },
  {
    id: "bergamot-white-tea",
    slug: "bergamot-white-tea",
    name: "Bergamot & White Tea",
    tagline: "Bright bergamot, papery white tea, soft woods",
    description:
      "Bergamot & White Tea sits at the lighter end of the collection — a morning scent, a guest room scent, a scent for people who want their home to smell clean and considered without any particular drama. Bergamot provides its characteristic brightness, balanced by the almost papery delicacy of white tea and a base of soft woods that gives it just enough weight to last. Customers who claim not to like candles tend to like this one.",
    scentNotes: {
      top: ["Bergamot"],
      heart: ["White tea"],
      base: ["Soft woods"],
    },
    priceGbp: 48,
    image: "/images/products/product-lavender-mist.jpg",
    imageAlt: "Bergamot & White Tea candle in morning light",
    gallery: [
      {
        src: "/images/products/product-lavender-mist.jpg",
        alt: "Bergamot & White Tea candle in morning light",
      },
      {
        src: "/images/story/story-atelier.jpg",
        alt: "The Bermondsey atelier work space",
      },
      {
        src: "/images/process/process-raw.jpg",
        alt: "Raw wax, lavender, and wicks laid out on the studio bench",
      },
    ],
    scentFamily: "green",
    intensity: "soft",
  },
  {
    id: "fig-dark-tobacco",
    slug: "fig-dark-tobacco",
    name: "Fig & Dark Tobacco",
    tagline: "Ripe fig, cured tobacco, library warmth",
    description:
      "Fig & Dark Tobacco is the newest permanent addition to the collection and the one that divides opinion most productively. The fig is ripe rather than green, full and almost jammy. The tobacco note — cured, not smoky — adds a warmth that is more library than ashtray. Together they produce something deeply pleasurable and slightly unusual. It has become, unexpectedly, our most popular gift choice.",
    scentNotes: {
      top: ["Ripe fig"],
      heart: ["Cured tobacco"],
      base: ["Warm woods"],
    },
    priceGbp: 50,
    image: "/images/products/product-cedar-sage.jpg",
    imageAlt: "Fig & Dark Tobacco candle with botanical props",
    gallery: [
      {
        src: "/images/products/product-cedar-sage.jpg",
        alt: "Fig & Dark Tobacco candle with botanical props",
      },
      {
        src: "/images/story/ingredient-cedarwood.jpg",
        alt: "Cedarwood and botanical materials prepared for blending",
      },
      {
        src: "/images/process/process-pouring.jpg",
        alt: "Molten wax being poured in the atelier",
      },
    ],
    scentFamily: "warm",
    intensity: "balanced",
  },
  {
    id: "moss-mineral",
    slug: "moss-mineral",
    name: "Moss & Mineral",
    tagline: "Oakmoss, grey amber, petrichor accord",
    description:
      "Moss & Mineral is perhaps the hardest to describe, because it is reaching for something you have probably experienced but never named. It is the smell of wet stone beside running water. Of a forest floor after rain. Of cold air coming through an open window at altitude. Oakmoss, grey amber, and a carefully chosen petrichor accord combine to produce something that smells genuinely like a place rather than a product. For those who find most candles too domestic, this is the alternative.",
    scentNotes: {
      top: ["Petrichor accord"],
      heart: ["Oakmoss"],
      base: ["Grey amber"],
    },
    priceGbp: 54,
    image: "/images/products/product-amber-vetiver.jpg",
    imageAlt: "Moss & Mineral candle in an apothecary-style setting",
    gallery: [
      {
        src: "/images/products/product-amber-vetiver.jpg",
        alt: "Moss & Mineral candle in an apothecary-style setting",
      },
      {
        src: "/images/story/ingredient-lavender.jpg",
        alt: "Fresh lavender bundled beside curing candles",
      },
      {
        src: "/images/process/process-pouring.jpg",
        alt: "Molten wax being poured in the atelier",
      },
    ],
    scentFamily: "mineral",
    intensity: "balanced",
  },
  {
    id: "neroli-warm-cotton",
    slug: "neroli-warm-cotton",
    name: "Neroli & Warm Cotton",
    tagline: "Bitter orange blossom, warm cotton musk, ylang ylang",
    description:
      "Neroli & Warm Cotton closes the collection with something unambiguously optimistic. Neroli — extracted from bitter orange blossom — has a brightness that is distinct from other citrus notes, simultaneously fresh and faintly floral. We've grounded it in warm cotton musk and a trace of ylang ylang, which gives it a softness that makes it work as well in the evening as in the morning. If Bergamot & White Tea is a weekday morning, Neroli & Warm Cotton is a slow weekend one.",
    scentNotes: {
      top: ["Neroli"],
      heart: ["Ylang ylang"],
      base: ["Warm cotton musk"],
    },
    priceGbp: 48,
    image: "/images/products/product-collection-flat.jpg",
    imageAlt: "Neroli & Warm Cotton candle on linen",
    gallery: [
      {
        src: "/images/products/product-collection-flat.jpg",
        alt: "Neroli & Warm Cotton candle on linen",
      },
      {
        src: "/images/story/product-collection-flat.jpg",
        alt: "Botanical candle collection arranged on linen",
      },
      {
        src: "/images/process/process-finished.jpg",
        alt: "A finished Lumière candle in gift packaging",
      },
    ],
    scentFamily: "floral",
    intensity: "soft",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getSamplerEligibleProducts(): Product[] {
  return products;
}
