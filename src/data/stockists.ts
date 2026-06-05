export interface Stockist {
  name: string;
  city: string;
  region: string;
}

export const stockists: Stockist[] = [
  { name: "Labour and Wait", city: "London", region: "UK" },
  { name: "The New Craftsmen", city: "London", region: "UK" },
  { name: "Couverture & The Garbstore", city: "London", region: "UK" },
  { name: "Merci", city: "Paris", region: "EU" },
  { name: "Hutspot", city: "Amsterdam", region: "EU" },
];
