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
    region: "Haiti",
    description:
      "Haitian vetiver from iron-rich red clay in Les Cayes — smoky, leathery, and widely regarded as the finest in the world. The anchor in Amber & Vetiver and Moss & Mineral.",
  },
  {
    id: "cedarwood",
    name: "Cedarwood",
    region: "Atlas Mountains, Morocco",
    description:
      "Atlas cedarwood steam-distilled outside Azrou. Warm and round, it behaves more like a base note than a woody modifier — essential to Cedar & Sage.",
  },
  {
    id: "lavender",
    name: "Lavender",
    region: "Drôme Valley, France",
    description:
      "Altitude-grown lavender from the Bonnet family farm above Die. Higher linalool concentration and a clarity lowland crops cannot replicate — the heart of Lavender Mist.",
  },
  {
    id: "bergamot",
    name: "Bergamot",
    region: "Calabria, Italy",
    description:
      "Cold-pressed peel with characteristic brightness. A whisper in Lavender Mist; the opening note in Bergamot & White Tea.",
  },
  {
    id: "oakmoss",
    name: "Oakmoss",
    region: "Balkans",
    description:
      "Ethically foraged oakmoss lichen. Wet stone and forest floor — the mineral heart of Moss & Mineral.",
  },
  {
    id: "rose",
    name: "Rose absolute",
    region: "Grasse, France",
    description:
      "Centifolia rose absolute from Grasse, solvent-extracted to capture the full spectrum of the flower. The most costly ingredient we work with — the foundation of Rose Absolute.",
  },
  {
    id: "sandalwood",
    name: "Sandalwood",
    region: "Mysore, India",
    description:
      "Certified sustainable Mysore sandalwood. Creamy and long-lasting — the quiet warmth beneath Rose Absolute.",
  },
  {
    id: "neroli",
    name: "Neroli",
    region: "Grasse, France",
    description:
      "Extracted from bitter orange blossom. Simultaneously fresh and faintly floral — the bright opening of Neroli & Warm Cotton.",
  },
  {
    id: "fig",
    name: "Fig",
    region: "Grasse, France",
    description:
      "A ripe fig accord — full and almost jammy rather than green. The opening note in Fig & Dark Tobacco.",
  },
  {
    id: "amber",
    name: "Amber",
    region: "Resinous accord",
    description:
      "Warm, resinous amber forming the settled base of Amber & Vetiver — grounding without tipping into sweetness.",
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
