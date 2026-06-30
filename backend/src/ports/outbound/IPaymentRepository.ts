import { Payment } from '../../domain/entities/Payment';

export interface IPaymentRepository {
  findById(id: string): Promise<Payment | null>;
  findByCustomerId(customerId: string): Promise<Payment[]>;
  save(payment: Payment): Promise<Payment>;
  update(payment: Partial<Payment> & { id: string }): Promise<Payment>;
}
