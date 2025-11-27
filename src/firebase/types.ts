export type Order = {
  items: { itemId: string; qty: number }[];
  paymentId: string;
  totalAmount: number;
  totalGST: number;
  packingCharges: number;
  offerApplied: string | null;
  userId: string;
  outletId: string;
  createdAt: number;
};
