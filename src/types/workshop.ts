export type SlotStatus = "available" | "few_left" | "full";

export interface WorkshopSlot {
  id: string;
  date: string;
  time: string;
  title: string;
  duration: string;
  priceGbp: number;
  status: SlotStatus;
  spotsLeft?: number;
}
