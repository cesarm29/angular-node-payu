import { v4 as uuid } from 'uuid';
import { ISubscriptionService } from '../ports/inbound/ISubscriptionService';
import { ISubscriptionRepository } from '../ports/outbound/ISubscriptionRepository';
import { ICustomerRepository } from '../ports/outbound/ICustomerRepository';
import { IPayUGateway } from '../ports/outbound/IPayUGateway';
import { Subscription } from '../domain/entities/Subscription';
import { Currency } from '../domain/value-objects/Currency';

export class SubscriptionService implements ISubscriptionService {
  constructor(
    private subRepo: ISubscriptionRepository,
    private customerRepo: ICustomerRepository,
    private payuGateway: IPayUGateway
  ) {}

  async create(
    customerId: string,
    planName: string,
    amount: number,
    currency: Currency,
    frequency: string
  ): Promise<Subscription> {
    const customer = await this.customerRepo.findById(customerId);
    if (!customer) throw new Error('Customer not found');

    const subscription: Subscription = {
      id: uuid(),
      customerId,
      payuSubscriptionId: null,
      status: 'PENDING',
      planId: uuid(),
      planName,
      amount,
      currency,
      frequency,
      nextBillingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      createdAt: new Date(),
    };

    const result = await this.payuGateway.createSubscription({
      customerId: customer.id,
      planId: subscription.planId,
      planName,
      amount,
      currency,
      frequency,
      customerEmail: customer.email,
      customerName: customer.name,
    });

    subscription.payuSubscriptionId = result.subscriptionId;
    subscription.status = result.status;

    return this.subRepo.save(subscription);
  }

  async cancel(id: string): Promise<Subscription> {
    const sub = await this.subRepo.findById(id);
    if (!sub) throw new Error('Subscription not found');
    await this.payuGateway.cancelSubscription(sub.payuSubscriptionId!);
    sub.status = 'CANCELLED';
    return this.subRepo.update(sub);
  }

  async getByCustomer(customerId: string): Promise<Subscription[]> {
    return this.subRepo.findByCustomerId(customerId);
  }
}
