export interface ScentNotes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  scentNotes: ScentNotes;
  priceGbp: number;
  image: string;
  imageAlt: string;
}

export interface CartLine {
  productId: string;
  quantity: number;
}
