import { Subscription } from '../../domain/entities/Subscription';
import { Currency } from '../../domain/value-objects/Currency';

export interface ISubscriptionService {
  create(
    customerId: string,
    planName: string,
    amount: number,
    currency: Currency,
    frequency: string
  ): Promise<Subscription>;

  cancel(id: string): Promise<Subscription>;

  getByCustomer(customerId: string): Promise<Subscription[]>;
}
