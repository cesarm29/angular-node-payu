import { Payment } from '../../domain/entities/Payment';
import { Currency } from '../../domain/value-objects/Currency';
import { PaymentMethod } from '../../domain/value-objects/PaymentMethod';

export interface IPaymentService {
  createPayment(
    customerId: string,
    amount: number,
    currency: Currency,
    description: string,
    method: PaymentMethod
  ): Promise<Payment>;

  processPSEPayment(
    customerId: string,
    amount: number,
    currency: Currency,
    description: string,
    bankCode: string
  ): Promise<{ payment: Payment; redirectUrl: string }>;

  getByCustomer(customerId: string): Promise<Payment[]>;

  getById(id: string): Promise<Payment | null>;
}
