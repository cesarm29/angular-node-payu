export interface SubscriptionInfo {
  customerId: string;
  planId: string;
  planName: string;
  amount: number;
  currency: string;
  frequency: string;
  customerEmail: string;
  customerName: string;
}

export interface IPayUGateway {
  charge(
    amount: number,
    currency: string,
    description: string,
    method: string
  ): Promise<{ transactionId: string; status: string }>;

  chargePSE(
    amount: number,
    currency: string,
    description: string,
    bankCode: string
  ): Promise<{ transactionId: string; redirectUrl: string }>;

  createSubscription(info: SubscriptionInfo): Promise<{ subscriptionId: string; status: string }>;

  cancelSubscription(id: string): Promise<{ status: string }>;
}
