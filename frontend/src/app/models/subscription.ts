export interface Subscription {
  id: string;
  customerId: string;
  payuSubscriptionId: string | null;
  status: string;
  planId: string;
  planName: string;
  amount: number;
  currency: string;
  frequency: string;
  nextBillingDate: string;
  createdAt: string;
}
