import { Money } from '../value-objects/Money';
import { Currency } from '../value-objects/Currency';
import { PaymentStatus } from '../value-objects/PaymentStatus';
import { PaymentMethod } from '../value-objects/PaymentMethod';

export interface Payment {
  id: string;
  customerId: string;
  amount: Money;
  currency: Currency;
  status: PaymentStatus;
  payuTransactionId: string | null;
  description: string;
  paymentMethod: PaymentMethod;
  createdAt: Date;
}
