import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { ProductCardComponent } from '../components/product-card.component';
import { AlertComponent } from '../components/alert.component';
import { Product } from '../models/product';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [NgFor, ProductCardComponent, AlertComponent],
  template: `
    <div class="max-w-7xl mx-auto px-4 py-10">
      <h2 class="text-3xl font-bold text-gray-800 mb-8">Productos</h2>
      <app-alert [message]="alertMessage" [type]="alertType"></app-alert>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <app-product-card
          *ngFor="let p of products"
          [product]="p"
          (buy)="onBuy($event)"
          (payPSE)="onPayPSE($event)"
        />
      </div>
    </div>
  `,
})
export class ProductsComponent {
  products: Product[] = [
    { id: '1', name: 'Curso Angular', description: 'Aprende Angular 19 desde cero', price: 49.99, currency: 'USD', image: 'https://placehold.co/400x300/f68b1e/white?text=Angular' },
    { id: '2', name: 'Suscripcion Mensual', description: 'Acceso a todos los cursos', price: 29.99, currency: 'USD', image: 'https://placehold.co/400x300/f68b1e/white?text=Suscripcion' },
    { id: '3', name: 'Curso Node.js', description: 'Backend con Express y TypeScript', price: 39.99, currency: 'USD', image: 'https://placehold.co/400x300/f68b1e/white?text=Node' },
  ];

  alertMessage: string | null = null;
  alertType: 'success' | 'error' | 'info' = 'info';

  constructor(
    private api: ApiService,
    private router: Router
  ) {}

  async onBuy(product: Product): Promise<void> {
    try {
      await firstValueFrom(this.api.createPayment({
        customerId: 'c1',
        amount: product.price,
        currency: product.currency,
        description: product.name,
        method: 'CREDIT_CARD',
      }));
      this.router.navigate(['/success']);
    } catch (err: any) {
      this.alertMessage = err.error?.error || 'Error al procesar el pago';
      this.alertType = 'error';
    }
  }

  async onPayPSE(product: Product): Promise<void> {
    try {
      const result = await firstValueFrom(this.api.processPSEPayment({
        customerId: 'c1',
        amount: product.price,
        currency: product.currency,
        description: product.name,
        bankCode: '1001',
      }));
      window.open(result.redirectUrl, '_blank');
      this.router.navigate(['/success']);
    } catch (err: any) {
      this.alertMessage = err.error?.error || 'Error al procesar pago PSE';
      this.alertType = 'error';
    }
  }
}
