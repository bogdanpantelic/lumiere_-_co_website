import type { Product } from "../types/product";
import { getSamplerEligibleProducts } from "./products";

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: { id: string; label: string }[];
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: "mood",
    prompt: "What mood are you seeking?",
    options: [
      { id: "calm", label: "Calm and restorative" },
      { id: "warm", label: "Warm and enveloping" },
      { id: "fresh", label: "Fresh and airy" },
    ],
  },
  {
    id: "room",
    prompt: "Where will you burn it?",
    options: [
      { id: "bedroom", label: "Bedroom or bath" },
      { id: "living", label: "Living room" },
      { id: "study", label: "Study or library" },
    ],
  },
  {
    id: "family",
    prompt: "Which note family draws you in?",
    options: [
      { id: "floral", label: "Floral and pastoral" },
      { id: "woody", label: "Woody and resinous" },
      { id: "green", label: "Green and mineral" },
    ],
  },
  {
    id: "intensity",
    prompt: "How present should the scent be?",
    options: [
      { id: "soft", label: "Soft and intimate" },
      { id: "balanced", label: "Balanced through the room" },
      { id: "bold", label: "Bold and lingering" },
    ],
  },
  {
    id: "intent",
    prompt: "Is this for you or a gift?",
    options: [
      { id: "self", label: "For my own ritual" },
      { id: "gift", label: "A thoughtful gift" },
    ],
  },
];

const moodScores: Record<string, Partial<Record<string, number>>> = {
  calm: { "lavender-mist": 3, "neroli-warm-cotton": 2, "bergamot-white-tea": 1 },
  warm: { "amber-vetiver": 3, "fig-dark-tobacco": 2, "rose-absolute": 1 },
  fresh: { "bergamot-white-tea": 3, "moss-mineral": 2, "neroli-warm-cotton": 1 },
};

const roomScores: Record<string, Partial<Record<string, number>>> = {
  bedroom: { "lavender-mist": 3, "neroli-warm-cotton": 2 },
  living: { "fig-dark-tobacco": 2, "rose-absolute": 2, "neroli-warm-cotton": 2 },
  study: { "amber-vetiver": 3, "cedar-sage": 2, "moss-mineral": 1 },
};

const familyScores: Record<string, Partial<Record<string, number>>> = {
  floral: { "lavender-mist": 2, "rose-absolute": 3, "neroli-warm-cotton": 2 },
  woody: { "cedar-sage": 3, "amber-vetiver": 2, "fig-dark-tobacco": 1 },
  green: { "bergamot-white-tea": 2, "moss-mineral": 4 },
};

const intensityScores: Record<string, Partial<Record<string, number>>> = {
  soft: { "lavender-mist": 3, "bergamot-white-tea": 2, "neroli-warm-cotton": 2 },
  balanced: { "cedar-sage": 2, "fig-dark-tobacco": 2, "moss-mineral": 2, "rose-absolute": 2 },
  bold: { "amber-vetiver": 4 },
};

const intentScores: Record<string, Partial<Record<string, number>>> = {
  self: { "moss-mineral": 1, "amber-vetiver": 1 },
  gift: { "fig-dark-tobacco": 3, "rose-absolute": 2, "lavender-mist": 1 },
};

function addScores(
  totals: Record<string, number>,
  map: Partial<Record<string, number>>,
) {
  for (const [productId, points] of Object.entries(map)) {
    totals[productId] = (totals[productId] ?? 0) + (points ?? 0);
  }
}

export function recommendProduct(answers: Record<string, string>): Product {
  const eligible = getSamplerEligibleProducts();
  const totals: Record<string, number> = {};

  if (answers.mood) addScores(totals, moodScores[answers.mood] ?? {});
  if (answers.room) addScores(totals, roomScores[answers.room] ?? {});
  if (answers.family) addScores(totals, familyScores[answers.family] ?? {});
  if (answers.intensity)
    addScores(totals, intensityScores[answers.intensity] ?? {});
  if (answers.intent) addScores(totals, intentScores[answers.intent] ?? {});

  let best = eligible[0];
  let bestScore = -1;

  for (const product of eligible) {
    const score = totals[product.id] ?? 0;
    if (score > bestScore) {
      bestScore = score;
      best = product;
    }
  }

  return best;
}

export function getRecommendationCopy(
  product: Product,
  answers: Record<string, string>,
): string {
  const mood = answers.mood;
  if (mood === "calm" && product.id === "lavender-mist") {
    return "Drôme valley lavender and white musk suit a slower, restorative evening ritual.";
  }
  if (mood === "warm" && product.id === "amber-vetiver") {
    return "Resinous amber and Haitian vetiver create a cocooning warmth for cold nights.";
  }
  if (mood === "fresh" && product.id === "bergamot-white-tea") {
    return "Bright bergamot and papery white tea feel clean without losing depth.";
  }
  if (product.scentFamily === "woody") {
    return "Resinous woods and grounding notes make this a confident evening scent.";
  }
  if (product.scentFamily === "floral") {
    return "Layered florals read refined, never sweet — worth returning to.";
  }
  if (product.scentFamily === "mineral") {
    return "Wet stone and forest floor notes for those who find most candles too domestic.";
  }
  return `${product.name} balances the notes you chose with the quiet luxury of a hand-poured atelier candle.`;
}
