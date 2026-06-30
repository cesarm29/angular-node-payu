import express from 'express';
import cors from 'cors';
import { DependencyInjection } from './DependencyInjection';

export function createApp(): express.Application {
  const app = express();
  app.use(cors());
  app.use(express.json());

  const di = new DependencyInjection();
  app.use('/api/payments', di.paymentController.getRouter());
  app.use('/api/subscriptions', di.subscriptionController.getRouter());
  app.use('/api', di.webhookController.getRouter());

  return app;
}
