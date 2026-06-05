export interface Ingredient {
  id: string;
  name: string;
  region: string;
  description: string;
}

export const ingredients: Ingredient[] = [
  {
    id: "vetiver",
    name: "Vetiver",
    region: "Réunion Island",
    description:
      "Steam-distilled roots from a family farm on Réunion. Earthy, smoky, and grounding — the anchor in our River Moss base.",
  },
  {
    id: "cedarwood",
    name: "Cedarwood",
    region: "Atlas Mountains, Morocco",
    description:
      "Sustainably harvested Atlas cedar. Resinous and warm, it lends depth to our woodland scents without overpowering the blend.",
  },
  {
    id: "lavender",
    name: "Lavender",
    region: "Provence, France",
    description:
      "High-altitude lavender from a small cooperative near Sault. Cut at dawn for the clearest, most honeyed floral character.",
  },
  {
    id: "bergamot",
    name: "Bergamot",
    region: "Calabria, Italy",
    description:
      "Cold-pressed peel from Calabrian orchards. Bright and slightly bitter — the opening note in many of our Mediterranean blends.",
  },
  {
    id: "oakmoss",
    name: "Oakmoss",
    region: "Balkans",
    description:
      "Ethically foraged oakmoss lichen from Balkan forests. Wet stone and forest floor — essential to our chypre-style compositions.",
  },
  {
    id: "fig",
    name: "Fig",
    region: "Grasse, France",
    description:
      "A green fig accord built from leaf and fruit extracts sourced near Grasse. Milky, sun-warmed, and quietly luxurious.",
  },
  {
    id: "iris",
    name: "Iris",
    region: "Tuscany, Italy",
    description:
      "Orris root aged three years before extraction. Powdery, violet-tinged, and impossibly refined in the heart of Fig & Stone.",
  },
  {
    id: "galbanum",
    name: "Galbanum",
    region: "Iran",
    description:
      "Resin tapped from wild ferula plants. Sharp green cut-grass notes that open River Moss like morning air over wet stone.",
  },
  {
    id: "sandalwood",
    name: "Sandalwood",
    region: "Mysore, India",
    description:
      "Certified sustainable Mysore sandalwood. Creamy, milky, and long-lasting — the quiet warmth beneath Winter Atelier.",
  },
  {
    id: "tonka",
    name: "Tonka",
    region: "Venezuela",
    description:
      "Cured tonka beans with their signature almond-hay sweetness. Rounds Provence Dusk with a soft, hay-dried warmth.",
  },
];

const ingredientMap = new Map(
  ingredients.map((ing) => [ing.name.toLowerCase(), ing]),
);

/** Match a scent note string to provenance data (case-insensitive, partial). */
export function findIngredient(note: string): Ingredient | undefined {
  const normalized = note.trim().toLowerCase();

  const exact = ingredientMap.get(normalized);
  if (exact) return exact;

  for (const ing of ingredients) {
    if (
      normalized.includes(ing.name.toLowerCase()) ||
      ing.name.toLowerCase().includes(normalized)
    ) {
      return ing;
    }
  }

  return undefined;
}
