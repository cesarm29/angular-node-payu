import { DatabaseConnection } from './DatabaseConnection';
import { IPaymentRepository } from '../../../ports/outbound/IPaymentRepository';
import { Payment } from '../../../domain/entities/Payment';
import { Money } from '../../../domain/value-objects/Money';
import { Currency } from '../../../domain/value-objects/Currency';
import { PaymentStatus } from '../../../domain/value-objects/PaymentStatus';
import { PaymentMethod } from '../../../domain/value-objects/PaymentMethod';

export class PaymentRepository implements IPaymentRepository {
  constructor(private db: DatabaseConnection) {}

  mapRow(row: any): Payment {
    return {
      id: row.id,
      customerId: row.customer_id,
      amount: new Money(row.amount, row.currency),
      currency: row.currency,
      status: row.status,
      payuTransactionId: row.payu_transaction_id,
      description: row.description,
      paymentMethod: row.payment_method,
      createdAt: row.created_at,
    };
  }

  async findById(id: string): Promise<Payment | null> {
    const result = await this.db.query('SELECT * FROM payments WHERE id = $1', [id]);
    return result.rows[0] ? this.mapRow(result.rows[0]) : null;
  }

  async findByCustomerId(customerId: string): Promise<Payment[]> {
    const result = await this.db.query('SELECT * FROM payments WHERE customer_id = $1 ORDER BY created_at DESC', [customerId]);
    return result.rows.map(this.mapRow);
  }

  async save(payment: Payment): Promise<Payment> {
    const result = await this.db.query(
      `INSERT INTO payments (id, customer_id, amount, currency, status, payu_transaction_id, description, payment_method, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
      [payment.id, payment.customerId, payment.amount.amount, payment.currency, payment.status, payment.payuTransactionId, payment.description, payment.paymentMethod, payment.createdAt]
    );
    return this.mapRow(result.rows[0]);
  }

  async update(payment: Partial<Payment> & { id: string }): Promise<Payment> {
    const result = await this.db.query(
      `UPDATE payments SET status=$1, payu_transaction_id=$2 WHERE id=$3 RETURNING *`,
      [payment.status, payment.payuTransactionId, payment.id]
    );
    return this.mapRow(result.rows[0]);
  }
}
