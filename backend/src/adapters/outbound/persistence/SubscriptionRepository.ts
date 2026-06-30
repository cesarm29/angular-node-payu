import { DatabaseConnection } from './DatabaseConnection';
import { ISubscriptionRepository } from '../../../ports/outbound/ISubscriptionRepository';
import { Subscription } from '../../../domain/entities/Subscription';

export class SubscriptionRepository implements ISubscriptionRepository {
  constructor(private db: DatabaseConnection) {}

  mapRow(row: any): Subscription {
    return {
      id: row.id,
      customerId: row.customer_id,
      payuSubscriptionId: row.payu_subscription_id,
      status: row.status,
      planId: row.plan_id,
      planName: row.plan_name,
      amount: row.amount,
      currency: row.currency,
      frequency: row.frequency,
      nextBillingDate: row.next_billing_date,
      createdAt: row.created_at,
    };
  }

  async findById(id: string): Promise<Subscription | null> {
    const result = await this.db.query('SELECT * FROM subscriptions WHERE id = $1', [id]);
    return result.rows[0] ? this.mapRow(result.rows[0]) : null;
  }

  async findByCustomerId(customerId: string): Promise<Subscription[]> {
    const result = await this.db.query('SELECT * FROM subscriptions WHERE customer_id = $1 ORDER BY created_at DESC', [customerId]);
    return result.rows.map(this.mapRow);
  }

  async save(subscription: Subscription): Promise<Subscription> {
    const result = await this.db.query(
      `INSERT INTO subscriptions (id, customer_id, payu_subscription_id, status, plan_id, plan_name, amount, currency, frequency, next_billing_date, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING *`,
      [subscription.id, subscription.customerId, subscription.payuSubscriptionId, subscription.status, subscription.planId, subscription.planName, subscription.amount, subscription.currency, subscription.frequency, subscription.nextBillingDate, subscription.createdAt]
    );
    return this.mapRow(result.rows[0]);
  }

  async update(subscription: Partial<Subscription> & { id: string }): Promise<Subscription> {
    const result = await this.db.query(
      `UPDATE subscriptions SET status=$1, next_billing_date=$2, payu_subscription_id=$3 WHERE id=$4 RETURNING *`,
      [subscription.status, subscription.nextBillingDate, subscription.payuSubscriptionId, subscription.id]
    );
    return this.mapRow(result.rows[0]);
  }
}
