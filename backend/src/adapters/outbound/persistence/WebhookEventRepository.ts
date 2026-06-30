import { DatabaseConnection } from './DatabaseConnection';
import { IWebhookEventRepository } from '../../../ports/outbound/IWebhookEventRepository';
import { WebhookEvent, WebhookEventStatus } from '../../../domain/entities/WebhookEvent';

export class WebhookEventRepository implements IWebhookEventRepository {
  constructor(private db: DatabaseConnection) {}

  mapRow(row: any): WebhookEvent {
    return {
      id: row.id,
      payuEventId: row.payu_event_id,
      type: row.type,
      data: row.data,
      status: row.status as WebhookEventStatus,
      createdAt: row.created_at,
    };
  }

  async findById(id: string): Promise<WebhookEvent | null> {
    const result = await this.db.query('SELECT * FROM webhook_events WHERE id = $1', [id]);
    return result.rows[0] ? this.mapRow(result.rows[0]) : null;
  }

  async findByPayuEventId(payuEventId: string): Promise<WebhookEvent | null> {
    const result = await this.db.query('SELECT * FROM webhook_events WHERE payu_event_id = $1', [payuEventId]);
    return result.rows[0] ? this.mapRow(result.rows[0]) : null;
  }

  async save(event: WebhookEvent): Promise<WebhookEvent> {
    const result = await this.db.query(
      `INSERT INTO webhook_events (id, payu_event_id, type, data, status, created_at)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [event.id, event.payuEventId, event.type, JSON.stringify(event.data), event.status, event.createdAt]
    );
    return this.mapRow(result.rows[0]);
  }

  async update(event: Partial<WebhookEvent> & { id: string }): Promise<WebhookEvent> {
    const result = await this.db.query(
      `UPDATE webhook_events SET status=$1 WHERE id=$2 RETURNING *`,
      [event.status, event.id]
    );
    return this.mapRow(result.rows[0]);
  }
}
