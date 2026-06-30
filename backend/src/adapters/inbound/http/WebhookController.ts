import { Router, Request, Response } from 'express';
import { IWebhookService } from '../../../ports/inbound/IWebhookService';

export class WebhookController {
  private router: Router;

  constructor(private webhookService: IWebhookService) {
    this.router = Router();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    this.router.post('/webhook', this.handleWebhook.bind(this));
  }

  getRouter(): Router {
    return this.router;
  }

  async handleWebhook(req: Request, res: Response): Promise<void> {
    try {
      const event = await this.webhookService.processEvent(req.body);
      res.status(200).json({ received: true, eventId: event.id });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }
}
