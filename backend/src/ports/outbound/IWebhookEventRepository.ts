import { WebhookEvent } from '../../domain/entities/WebhookEvent';

export interface IWebhookEventRepository {
  findById(id: string): Promise<WebhookEvent | null>;
  findByPayuEventId(payuEventId: string): Promise<WebhookEvent | null>;
  save(event: WebhookEvent): Promise<WebhookEvent>;
  update(event: Partial<WebhookEvent> & { id: string }): Promise<WebhookEvent>;
}
