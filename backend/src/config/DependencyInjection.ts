import { DatabaseConnection } from '../adapters/outbound/persistence/DatabaseConnection';
import { CustomerRepository } from '../adapters/outbound/persistence/CustomerRepository';
import { PaymentRepository } from '../adapters/outbound/persistence/PaymentRepository';
import { SubscriptionRepository } from '../adapters/outbound/persistence/SubscriptionRepository';
import { WebhookEventRepository } from '../adapters/outbound/persistence/WebhookEventRepository';
import { PayUApiGateway } from '../adapters/outbound/persistence/PayUApiGateway';
import { PaymentService } from '../services/PaymentService';
import { SubscriptionService } from '../services/SubscriptionService';
import { WebhookService } from '../services/WebhookService';
import { PaymentController } from '../adapters/inbound/http/PaymentController';
import { SubscriptionController } from '../adapters/inbound/http/SubscriptionController';
import { WebhookController } from '../adapters/inbound/http/WebhookController';

export class DependencyInjection {
  private db: DatabaseConnection;
  customerRepo: CustomerRepository;
  paymentRepo: PaymentRepository;
  subRepo: SubscriptionRepository;
  webhookEventRepo: WebhookEventRepository;
  payuGateway: PayUApiGateway;
  paymentService: PaymentService;
  subscriptionService: SubscriptionService;
  webhookService: WebhookService;
  paymentController: PaymentController;
  subscriptionController: SubscriptionController;
  webhookController: WebhookController;

  constructor() {
    this.db = new DatabaseConnection();
    this.customerRepo = new CustomerRepository(this.db);
    this.paymentRepo = new PaymentRepository(this.db);
    this.subRepo = new SubscriptionRepository(this.db);
    this.webhookEventRepo = new WebhookEventRepository(this.db);
    this.payuGateway = new PayUApiGateway();
    this.paymentService = new PaymentService(this.paymentRepo, this.customerRepo, this.payuGateway);
    this.subscriptionService = new SubscriptionService(this.subRepo, this.customerRepo, this.payuGateway);
    this.webhookService = new WebhookService(this.webhookEventRepo, this.paymentRepo, this.subRepo);
    this.paymentController = new PaymentController(this.paymentService);
    this.subscriptionController = new SubscriptionController(this.subscriptionService);
    this.webhookController = new WebhookController(this.webhookService);
  }
}
