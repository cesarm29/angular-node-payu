import { WebhookEvent } from '../../domain/entities/WebhookEvent';

export interface IWebhookService {
  processEvent(event: any): Promise<WebhookEvent>;
  handlePaymentConfirmation(data: any): Promise<void>;
  handleSubscriptionConfirmation(data: any): Promise<void>;
}
