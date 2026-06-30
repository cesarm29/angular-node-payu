import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-success',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="max-w-lg mx-auto px-4 py-20 text-center">
      <div class="bg-white rounded-2xl shadow-lg p-10">
        <div class="text-6xl mb-4">&#10004;</div>
        <h1 class="text-3xl font-bold text-green-600 mb-2">Pago Exitoso</h1>
        <p class="text-gray-500 mb-6">Tu transacci&oacute;n se ha completado correctamente.</p>
        <a routerLink="/products"
          class="bg-payu-orange text-white px-8 py-3 rounded-lg font-semibold hover:bg-payu-dark transition">
          Volver a Productos
        </a>
      </div>
    </div>
  `,
})
export class SuccessComponent {}
