import { Subscription } from '../../domain/entities/Subscription';

export interface ISubscriptionRepository {
  findById(id: string): Promise<Subscription | null>;
  findByCustomerId(customerId: string): Promise<Subscription[]>;
  save(subscription: Subscription): Promise<Subscription>;
  update(subscription: Partial<Subscription> & { id: string }): Promise<Subscription>;
}
