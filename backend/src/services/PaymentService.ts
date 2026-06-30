import { v4 as uuid } from 'uuid';
import { IPaymentService } from '../ports/inbound/IPaymentService';
import { IPaymentRepository } from '../ports/outbound/IPaymentRepository';
import { ICustomerRepository } from '../ports/outbound/ICustomerRepository';
import { IPayUGateway } from '../ports/outbound/IPayUGateway';
import { Payment } from '../domain/entities/Payment';
import { Money } from '../domain/value-objects/Money';
import { Currency } from '../domain/value-objects/Currency';
import { PaymentStatus } from '../domain/value-objects/PaymentStatus';
import { PaymentMethod } from '../domain/value-objects/PaymentMethod';
import { PayUException } from '../domain/exceptions/PayUException';

export class PaymentService implements IPaymentService {
  constructor(
    private paymentRepo: IPaymentRepository,
    private customerRepo: ICustomerRepository,
    private payuGateway: IPayUGateway
  ) {}

  async createPayment(
    customerId: string,
    amount: number,
    currency: Currency,
    description: string,
    method: PaymentMethod
  ): Promise<Payment> {
    const customer = await this.customerRepo.findById(customerId);
    if (!customer) throw new Error('Customer not found');

    const payment: Payment = {
      id: uuid(),
      customerId,
      amount: new Money(amount, currency),
      currency,
      status: PaymentStatus.PENDING,
      payuTransactionId: null,
      description,
      paymentMethod: method,
      createdAt: new Date(),
    };

    try {
      const result = await this.payuGateway.charge(amount, currency, description, method);
      payment.payuTransactionId = result.transactionId;
      payment.status = result.status as PaymentStatus;
    } catch (err) {
      payment.status = PaymentStatus.ERROR;
      await this.paymentRepo.save(payment);
      if (err instanceof PayUException) throw err;
      throw new PayUException('Payment processing failed');
    }

    return this.paymentRepo.save(payment);
  }

  async processPSEPayment(
    customerId: string,
    amount: number,
    currency: Currency,
    description: string,
    bankCode: string
  ): Promise<{ payment: Payment; redirectUrl: string }> {
    const customer = await this.customerRepo.findById(customerId);
    if (!customer) throw new Error('Customer not found');

    const payment: Payment = {
      id: uuid(),
      customerId,
      amount: new Money(amount, currency),
      currency,
      status: PaymentStatus.PENDING,
      payuTransactionId: null,
      description,
      paymentMethod: PaymentMethod.PSE,
      createdAt: new Date(),
    };

    let redirectUrl: string;
    try {
      const result = await this.payuGateway.chargePSE(amount, currency, description, bankCode);
      payment.payuTransactionId = result.transactionId;
      redirectUrl = result.redirectUrl;
    } catch (err) {
      payment.status = PaymentStatus.ERROR;
      await this.paymentRepo.save(payment);
      if (err instanceof PayUException) throw err;
      throw new PayUException('PSE payment processing failed');
    }

    const saved = await this.paymentRepo.save(payment);
    return { payment: saved, redirectUrl };
  }

  async getByCustomer(customerId: string): Promise<Payment[]> {
    return this.paymentRepo.findByCustomerId(customerId);
  }

  async getById(id: string): Promise<Payment | null> {
    return this.paymentRepo.findById(id);
  }
}
