import axios from 'axios';
import * as crypto from 'crypto';
import { IPayUGateway, SubscriptionInfo } from '../../../ports/outbound/IPayUGateway';
import { PayUException } from '../../../domain/exceptions/PayUException';

export class PayUApiGateway implements IPayUGateway {
  private baseUrl: string;
  private apiKey: string;
  private apiLogin: string;
  private accountId: string;
  private merchantId: string;

  constructor() {
    this.baseUrl = process.env.PAYU_BASE_URL || 'https://sandbox.api.payulatam.com/payments-api/4.0/service.cgi';
    this.apiKey = process.env.PAYU_API_KEY || 'CHANGE_ME_API_KEY';
    this.apiLogin = process.env.PAYU_API_LOGIN || 'CHANGE_ME_API_LOGIN';
    this.accountId = process.env.PAYU_ACCOUNT_ID || 'CHANGE_ME_ACCOUNT_ID';
    this.merchantId = process.env.PAYU_MERCHANT_ID || 'CHANGE_ME_MERCHANT_ID';
  }

  private buildSignature(method: string): string {
    const raw = `${this.apiKey}~${this.merchantId}~${method}~${Date.now()}`;
    return crypto.createHash('md5').update(raw).digest('hex');
  }

  private async callApi(payload: any): Promise<any> {
    try {
      const signature = this.buildSignature(payload.test ? 'PING' : 'SUBMIT_TRANSACTION');
      const response = await axios.post(this.baseUrl, {
        ...payload,
        apiKey: this.apiKey,
        apiLogin: this.apiLogin,
        signature,
      });
      return response.data;
    } catch (err: any) {
      throw new PayUException(
        err.response?.data?.error || 'PayU API call failed',
        err.response?.status?.toString(),
        err.response?.data
      );
    }
  }

  async charge(
    amount: number,
    currency: string,
    description: string,
    method: string
  ): Promise<{ transactionId: string; status: string }> {
    const payload = {
      language: 'es',
      command: 'SUBMIT_TRANSACTION',
      transaction: {
        order: {
          accountId: this.accountId,
          description,
          language: 'es',
          notifyUrl: 'http://localhost:3003/api/webhook',
          additionalValues: {
            TX_VALUE: { value: amount, currency },
          },
        },
        creditCard: method === 'CREDIT_CARD' ? { processWithoutCvv2: true } : undefined,
        type: 'AUTHORIZATION_AND_CAPTURE',
        paymentMethod: method,
        paymentCountry: 'CO',
        deviceSessionId: crypto.randomUUID(),
        ipAddress: '127.0.0.1',
        cookie: 'session_cookie',
        userAgent: 'Mozilla/5.0',
      },
      test: process.env.PAYU_TEST === 'true',
    };

    const result = await this.callApi(payload);
    const txResult = result?.transactionResponse;
    return {
      transactionId: txResult?.transactionId || crypto.randomUUID(),
      status: txResult?.state || 'PENDING',
    };
  }

  async chargePSE(
    amount: number,
    currency: string,
    description: string,
    bankCode: string
  ): Promise<{ transactionId: string; redirectUrl: string }> {
    const payload = {
      language: 'es',
      command: 'SUBMIT_TRANSACTION',
      transaction: {
        order: {
          accountId: this.accountId,
          description,
          language: 'es',
          notifyUrl: 'http://localhost:3003/api/webhook',
          additionalValues: {
            TX_VALUE: { value: amount, currency },
          },
        },
        payer: {
          emailAddress: 'payer@example.com',
          fullName: 'John Doe',
        },
        extraParameters: {
          PSE_BANK_CODE: bankCode,
          PSE_REFERENCE: crypto.randomUUID(),
          PSE_PAYER_DOCUMENT_TYPE: 'CC',
          PSE_PAYER_DOCUMENT_NUMBER: '123456789',
        },
        type: 'AUTHORIZATION_AND_CAPTURE',
        paymentMethod: 'PSE',
        paymentCountry: 'CO',
        deviceSessionId: crypto.randomUUID(),
        ipAddress: '127.0.0.1',
        cookie: 'session_cookie',
        userAgent: 'Mozilla/5.0',
      },
      test: process.env.PAYU_TEST === 'true',
    };

    const result = await this.callApi(payload);
    const txResult = result?.transactionResponse;
    return {
      transactionId: txResult?.transactionId || crypto.randomUUID(),
      redirectUrl: txResult?.extraParameters?.BANK_URL || txResult?.bankUrl || `https://checkout.payu.com/pse?ref=${crypto.randomUUID()}`,
    };
  }

  async createSubscription(info: SubscriptionInfo): Promise<{ subscriptionId: string; status: string }> {
    const payload = {
      language: 'es',
      command: 'SUBMIT_TRANSACTION',
      transaction: {
        order: {
          accountId: this.accountId,
          description: `Subscription: ${info.planName}`,
          language: 'es',
          notifyUrl: 'http://localhost:3003/api/webhook',
          additionalValues: {
            TX_VALUE: { value: info.amount, currency: info.currency },
          },
        },
        type: 'AUTHORIZATION_AND_CAPTURE',
        paymentMethod: 'CREDIT_CARD',
        paymentCountry: 'CO',
        deviceSessionId: crypto.randomUUID(),
        ipAddress: '127.0.0.1',
        cookie: 'session_cookie',
        userAgent: 'Mozilla/5.0',
        extraParameters: {
          RECURRING: 'true',
          RECURRING_FREQUENCY: info.frequency,
          RECURRING_PLAN_NAME: info.planName,
        },
      },
      test: process.env.PAYU_TEST === 'true',
    };

    const result = await this.callApi(payload);
    const txResult = result?.transactionResponse;
    return {
      subscriptionId: txResult?.transactionId || crypto.randomUUID(),
      status: txResult?.state || 'ACTIVE',
    };
  }

  async cancelSubscription(id: string): Promise<{ status: string }> {
    const payload = {
      language: 'es',
      command: 'SUBMIT_TRANSACTION',
      transaction: {
        order: { accountId: this.accountId, description: 'Cancel subscription' },
        type: 'VOID',
        parentTransactionId: id,
      },
      test: process.env.PAYU_TEST === 'true',
    };

    const result = await this.callApi(payload);
    return { status: result?.transactionResponse?.state || 'CANCELLED' };
  }
}
