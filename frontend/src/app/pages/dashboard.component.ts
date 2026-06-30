import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf, CurrencyPipe, DatePipe, SlicePipe } from '@angular/common';
import { firstValueFrom } from 'rxjs';
import { Payment } from '../models/payment';
import { Subscription } from '../models/subscription';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [NgFor, NgIf, CurrencyPipe, DatePipe, SlicePipe],
  template: `
    <div class="max-w-7xl mx-auto px-4 py-10">
      <h2 class="text-3xl font-bold text-gray-800 mb-8">Panel de Control</h2>

      <section class="mb-10">
        <h3 class="text-xl font-semibold text-gray-700 mb-4">Pagos</h3>
        <div class="bg-white rounded-xl shadow-md overflow-hidden">
          <table class="w-full text-sm">
            <thead class="bg-gray-100 text-gray-600 uppercase text-xs">
              <tr>
                <th class="text-left px-4 py-3">ID</th>
                <th class="text-left px-4 py-3">Monto</th>
                <th class="text-left px-4 py-3">Estado</th>
                <th class="text-left px-4 py-3">Metodo</th>
                <th class="text-left px-4 py-3">Fecha</th>
              </tr>
            </thead>
            <tbody class="divide-y">
              <tr *ngFor="let p of payments" class="hover:bg-gray-50">
                <td class="px-4 py-3 font-mono text-xs">{{ p.id | slice:0:8 }}...</td>
                <td class="px-4 py-3">{{ p.amount.amount | currency:p.currency }}</td>
                <td class="px-4 py-3">
                  <span [class]="'px-2 py-1 rounded-full text-xs font-medium ' + statusClass(p.status)">
                    {{ p.status }}
                  </span>
                </td>
                <td class="px-4 py-3">{{ p.paymentMethod }}</td>
                <td class="px-4 py-3">{{ p.createdAt | date:'short' }}</td>
              </tr>
            </tbody>
          </table>
          <div *ngIf="payments.length === 0" class="p-6 text-center text-gray-400">
            No hay pagos registrados
          </div>
        </div>
      </section>

      <section>
        <h3 class="text-xl font-semibold text-gray-700 mb-4">Suscripciones</h3>
        <div class="bg-white rounded-xl shadow-md overflow-hidden">
          <table class="w-full text-sm">
            <thead class="bg-gray-100 text-gray-600 uppercase text-xs">
              <tr>
                <th class="text-left px-4 py-3">Plan</th>
                <th class="text-left px-4 py-3">Monto</th>
                <th class="text-left px-4 py-3">Estado</th>
                <th class="text-left px-4 py-3">Frecuencia</th>
                <th class="text-left px-4 py-3">Proximo cobro</th>
              </tr>
            </thead>
            <tbody class="divide-y">
              <tr *ngFor="let s of subscriptions" class="hover:bg-gray-50">
                <td class="px-4 py-3 font-medium">{{ s.planName }}</td>
                <td class="px-4 py-3">{{ s.amount | currency:s.currency }}</td>
                <td class="px-4 py-3">
                  <span [class]="'px-2 py-1 rounded-full text-xs font-medium ' + statusClass(s.status)">
                    {{ s.status }}
                  </span>
                </td>
                <td class="px-4 py-3">{{ s.frequency }}</td>
                <td class="px-4 py-3">{{ s.nextBillingDate | date:'short' }}</td>
              </tr>
            </tbody>
          </table>
          <div *ngIf="subscriptions.length === 0" class="p-6 text-center text-gray-400">
            No hay suscripciones registradas
          </div>
        </div>
      </section>
    </div>
  `,
})
export class DashboardComponent implements OnInit {
  payments: Payment[] = [];
  subscriptions: Subscription[] = [];

  constructor(private api: ApiService) {}

  async ngOnInit(): Promise<void> {
    try {
      this.payments = await firstValueFrom(this.api.getPayments('c1'));
    } catch {}
    try {
      this.subscriptions = await firstValueFrom(this.api.getSubscriptions('c1'));
    } catch {}
  }

  statusClass(status: string): string {
    const approved = 'bg-green-100 text-green-700';
    const pending = 'bg-yellow-100 text-yellow-700';
    const error = 'bg-red-100 text-red-700';
    const map: Record<string, string> = {
      APPROVED: approved,
      ACTIVE: approved,
      PENDING: pending,
      CANCELLED: 'bg-gray-100 text-gray-600',
      DECLINED: error,
      ERROR: error,
    };
    return map[status] || pending;
  }
}
