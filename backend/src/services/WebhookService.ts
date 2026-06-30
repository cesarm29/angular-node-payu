import { v4 as uuid } from 'uuid';
import { IWebhookService } from '../ports/inbound/IWebhookService';
import { IWebhookEventRepository } from '../ports/outbound/IWebhookEventRepository';
import { IPaymentRepository } from '../ports/outbound/IPaymentRepository';
import { ISubscriptionRepository } from '../ports/outbound/ISubscriptionRepository';
import { WebhookEvent } from '../domain/entities/WebhookEvent';
import { PaymentStatus } from '../domain/value-objects/PaymentStatus';

export class WebhookService implements IWebhookService {
  constructor(
    private webhookEventRepo: IWebhookEventRepository,
    private paymentRepo: IPaymentRepository,
    private subRepo: ISubscriptionRepository
  ) {}

  async processEvent(event: any): Promise<WebhookEvent> {
    const webhookEvent: WebhookEvent = {
      id: uuid(),
      payuEventId: event.id || uuid(),
      type: event.type || 'UNKNOWN',
      data: event,
      status: 'RECEIVED',
      createdAt: new Date(),
    };

    try {
      if (event.type === 'payment.confirmation') {
        await this.handlePaymentConfirmation(event.data);
      } else if (event.type === 'subscription.confirmation') {
        await this.handleSubscriptionConfirmation(event.data);
      }
      webhookEvent.status = 'PROCESSED';
    } catch {
      webhookEvent.status = 'FAILED';
    }

    return this.webhookEventRepo.save(webhookEvent);
  }

  async handlePaymentConfirmation(data: any): Promise<void> {
    const transactionId = data.transactionId;
    const status = data.status === 'APPROVED' ? PaymentStatus.APPROVED
      : data.status === 'DECLINED' ? PaymentStatus.DECLINED
      : PaymentStatus.ERROR;

    const payments = await this.paymentRepo.findByCustomerId(data.customerId || '');
    const payment = payments.find(p => p.payuTransactionId === transactionId);
    if (payment) {
      payment.status = status;
      if (data.payuTransactionId) payment.payuTransactionId = data.payuTransactionId;
      await this.paymentRepo.update(payment);
    }
  }

  async handleSubscriptionConfirmation(data: any): Promise<void> {
    const subId = data.subscriptionId;
    const subs = await this.subRepo.findByCustomerId(data.customerId || '');
    const sub = subs.find(s => s.payuSubscriptionId === subId);
    if (sub) {
      sub.status = data.status || 'ACTIVE';
      if (data.nextBillingDate) sub.nextBillingDate = new Date(data.nextBillingDate);
      await this.subRepo.update(sub);
    }
  }
}
