import { DatabaseConnection } from './DatabaseConnection';
import { ICustomerRepository } from '../../../ports/outbound/ICustomerRepository';
import { Customer } from '../../../domain/entities/Customer';

export class CustomerRepository implements ICustomerRepository {
  constructor(private db: DatabaseConnection) {}

  async findById(id: string): Promise<Customer | null> {
    const result = await this.db.query('SELECT * FROM customers WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  async findByEmail(email: string): Promise<Customer | null> {
    const result = await this.db.query('SELECT * FROM customers WHERE email = $1', [email]);
    return result.rows[0] || null;
  }

  async save(customer: Customer): Promise<Customer> {
    const result = await this.db.query(
      `INSERT INTO customers (id, email, name, payu_customer_id, created_at)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [customer.id, customer.email, customer.name, customer.payuCustomerId, customer.createdAt]
    );
    return result.rows[0];
  }

  async update(customer: Customer): Promise<Customer> {
    const result = await this.db.query(
      `UPDATE customers SET email=$1, name=$2, payu_customer_id=$3 WHERE id=$4 RETURNING *`,
      [customer.email, customer.name, customer.payuCustomerId, customer.id]
    );
    return result.rows[0];
  }
}
