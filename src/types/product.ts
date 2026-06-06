export interface ScentNotes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description?: string;
  scentNotes: ScentNotes;
  priceGbp: number;
  image: string;
  imageAlt: string;
  gallery?: ProductImage[];
  scentFamily?: "floral" | "woody" | "green" | "warm" | "mineral";
  intensity?: "soft" | "balanced" | "bold";
}

export interface CartLine {
  productId: string;
  quantity: number;
  samplerScentIds?: string[];
}
