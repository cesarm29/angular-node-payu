import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  template: `
    <header class="bg-payu-orange text-white shadow-lg">
      <div class="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <a routerLink="/" class="text-2xl font-bold tracking-tight">PayU</a>
        <nav class="flex gap-6">
          <a routerLink="/products" class="hover:text-orange-100 transition font-medium">Productos</a>
          <a routerLink="/dashboard" class="hover:text-orange-100 transition font-medium">Panel</a>
        </nav>
      </div>
    </header>
  `,
})
export class HeaderComponent {}
