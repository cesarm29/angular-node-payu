import { Router, Request, Response } from 'express';
import { ISubscriptionService } from '../../../ports/inbound/ISubscriptionService';
import { Currency } from '../../../domain/value-objects/Currency';

export class SubscriptionController {
  private router: Router;

  constructor(private subService: ISubscriptionService) {
    this.router = Router();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    this.router.post('/', this.create.bind(this));
    this.router.post('/:id/cancel', this.cancel.bind(this));
    this.router.get('/', this.getAll.bind(this));
  }

  getRouter(): Router {
    return this.router;
  }

  async create(req: Request, res: Response): Promise<void> {
    try {
      const { customerId, planName, amount, currency, frequency } = req.body;
      const sub = await this.subService.create(
        customerId,
        planName,
        amount,
        currency as Currency,
        frequency
      );
      res.status(201).json(sub);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  }

  async cancel(req: Request, res: Response): Promise<void> {
    try {
      const sub = await this.subService.cancel(req.params.id);
      res.json(sub);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  }

  async getAll(req: Request, res: Response): Promise<void> {
    try {
      const customerId = req.query.customerId as string;
      if (!customerId) {
        res.status(400).json({ error: 'customerId required' });
        return;
      }
      const subs = await this.subService.getByCustomer(customerId);
      res.json(subs);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  }
}
