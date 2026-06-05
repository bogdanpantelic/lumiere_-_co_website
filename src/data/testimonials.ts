export interface Testimonial {
  id: string;
  quote: string;
  attribution: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "The Fig & Stone candle smells like a garden after rain — I bought three as gifts and kept one for myself.",
    attribution: "Helena, Islington",
  },
  {
    id: "t2",
    quote:
      "Finally a candle brand that feels considered. The packaging alone is worth the price.",
    attribution: "Claire, gift buyer",
  },
  {
    id: "t3",
    quote:
      "The workshop was intimate and unhurried. Élise explains every step with such care.",
    attribution: "Priya, Bermondsey",
  },
];
