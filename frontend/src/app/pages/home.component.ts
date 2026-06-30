import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="max-w-4xl mx-auto px-4 py-20 text-center">
      <h1 class="text-5xl font-extrabold text-gray-900 mb-4">
        Pagos con <span class="text-payu-orange">PayU</span>
      </h1>
      <p class="text-xl text-gray-500 mb-8">
        Integraci&oacute;n de pagos con tarjeta de cr&eacute;dito y PSE
      </p>
      <div class="flex justify-center gap-4">
        <a routerLink="/products"
          class="bg-payu-orange text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-payu-dark transition">
          Ver Productos
        </a>
        <a routerLink="/dashboard"
          class="border-2 border-payu-orange text-payu-orange px-8 py-3 rounded-lg text-lg font-semibold hover:bg-payu-orange hover:text-white transition">
          Panel
        </a>
      </div>
    </section>
  `,
})
export class HomeComponent {}
