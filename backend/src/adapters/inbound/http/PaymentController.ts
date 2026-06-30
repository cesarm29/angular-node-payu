import { Router, Request, Response } from 'express';
import { IPaymentService } from '../../../ports/inbound/IPaymentService';
import { Currency } from '../../../domain/value-objects/Currency';
import { PaymentMethod } from '../../../domain/value-objects/PaymentMethod';

export class PaymentController {
  private router: Router;

  constructor(private paymentService: IPaymentService) {
    this.router = Router();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    this.router.post('/create', this.create.bind(this));
    this.router.post('/create-pse', this.createPSE.bind(this));
    this.router.get('/', this.getAll.bind(this));
  }

  getRouter(): Router {
    return this.router;
  }

  async create(req: Request, res: Response): Promise<void> {
    try {
      const { customerId, amount, currency, description, method } = req.body;
      const payment = await this.paymentService.createPayment(
        customerId,
        amount,
        currency as Currency,
        description,
        method as PaymentMethod
      );
      res.status(201).json(payment);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  }

  async createPSE(req: Request, res: Response): Promise<void> {
    try {
      const { customerId, amount, currency, description, bankCode } = req.body;
      const result = await this.paymentService.processPSEPayment(
        customerId,
        amount,
        currency as Currency,
        description,
        bankCode
      );
      res.status(201).json(result);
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
      const payments = await this.paymentService.getByCustomer(customerId);
      res.json(payments);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  }
}
