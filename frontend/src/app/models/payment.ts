export interface Payment {
  id: string;
  customerId: string;
  amount: { amount: number; currency: string };
  currency: string;
  status: string;
  payuTransactionId: string | null;
  description: string;
  paymentMethod: string;
  createdAt: string;
}
