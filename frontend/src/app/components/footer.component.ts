import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="bg-gray-800 text-gray-300 py-6 mt-12">
      <div class="max-w-7xl mx-auto px-4 text-center text-sm">
        &copy; 2026 PayU - Demo Integraci&oacute;n
      </div>
    </footer>
  `,
})
export class FooterComponent {}
