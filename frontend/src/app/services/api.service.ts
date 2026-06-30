import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Payment } from '../models/payment';
import { Subscription } from '../models/subscription';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private api = '/api';

  constructor(private http: HttpClient) {}

  createPayment(data: {
    customerId: string;
    amount: number;
    currency: string;
    description: string;
    method: string;
  }): Observable<Payment> {
    return this.http.post<Payment>(`${this.api}/payments/create`, data);
  }

  processPSEPayment(data: {
    customerId: string;
    amount: number;
    currency: string;
    description: string;
    bankCode: string;
  }): Observable<{ payment: Payment; redirectUrl: string }> {
    return this.http.post<{ payment: Payment; redirectUrl: string }>(
      `${this.api}/payments/create-pse`,
      data
    );
  }

  getPayments(customerId: string): Observable<Payment[]> {
    return this.http.get<Payment[]>(`${this.api}/payments?customerId=${customerId}`);
  }

  createSubscription(data: {
    customerId: string;
    planName: string;
    amount: number;
    currency: string;
    frequency: string;
  }): Observable<Subscription> {
    return this.http.post<Subscription>(`${this.api}/subscriptions`, data);
  }

  getSubscriptions(customerId: string): Observable<Subscription[]> {
    return this.http.get<Subscription[]>(
      `${this.api}/subscriptions?customerId=${customerId}`
    );
  }
}
