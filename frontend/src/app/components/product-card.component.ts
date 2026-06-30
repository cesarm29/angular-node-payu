import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgIf, CurrencyPipe } from '@angular/common';
import { Product } from '../models/product';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [NgIf, CurrencyPipe],
  template: `
    <div class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
      <img [src]="product.image" [alt]="product.name" class="w-full h-48 object-cover" />
      <div class="p-5">
        <h3 class="text-lg font-bold text-gray-800">{{ product.name }}</h3>
        <p class="text-gray-500 text-sm mt-1">{{ product.description }}</p>
        <p class="text-2xl font-bold text-payu-orange mt-3">
          {{ product.price | currency:product.currency }}
        </p>
        <div class="flex gap-2 mt-4">
          <button (click)="buy.emit(product)"
            class="flex-1 bg-payu-orange text-white py-2 rounded-lg hover:bg-payu-dark transition font-medium">
            Comprar
          </button>
          <button (click)="payPSE.emit(product)"
            class="flex-1 border-2 border-payu-orange text-payu-orange py-2 rounded-lg hover:bg-payu-orange hover:text-white transition font-medium">
            PSE
          </button>
        </div>
      </div>
    </div>
  `,
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Output() buy = new EventEmitter<Product>();
  @Output() payPSE = new EventEmitter<Product>();
}
