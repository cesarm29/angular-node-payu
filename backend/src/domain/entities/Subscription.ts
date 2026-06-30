import { Currency } from '../value-objects/Currency';

export interface Subscription {
  id: string;
  customerId: string;
  payuSubscriptionId: string | null;
  status: string;
  planId: string;
  planName: string;
  amount: number;
  currency: Currency;
  frequency: string;
  nextBillingDate: Date;
  createdAt: Date;
}
