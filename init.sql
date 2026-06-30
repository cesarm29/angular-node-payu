CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS customers (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  payu_customer_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY,
  customer_id UUID REFERENCES customers(id),
  amount DECIMAL(12,2) NOT NULL,
  currency VARCHAR(3) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
  payu_transaction_id VARCHAR(255),
  description TEXT,
  payment_method VARCHAR(30),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS subscriptions (
  id UUID PRIMARY KEY,
  customer_id UUID REFERENCES customers(id),
  payu_subscription_id VARCHAR(255),
  status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
  plan_id UUID,
  plan_name VARCHAR(255),
  amount DECIMAL(12,2) NOT NULL,
  currency VARCHAR(3) NOT NULL,
  frequency VARCHAR(20),
  next_billing_date TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS webhook_events (
  id UUID PRIMARY KEY,
  payu_event_id VARCHAR(255) UNIQUE,
  type VARCHAR(100) NOT NULL,
  data JSONB,
  status VARCHAR(20) DEFAULT 'RECEIVED',
  created_at TIMESTAMP DEFAULT NOW()
);
