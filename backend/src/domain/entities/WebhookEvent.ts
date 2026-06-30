export type WebhookEventStatus = 'RECEIVED' | 'PROCESSED' | 'FAILED';

export interface WebhookEvent {
  id: string;
  payuEventId: string;
  type: string;
  data: any;
  status: WebhookEventStatus;
  createdAt: Date;
}
