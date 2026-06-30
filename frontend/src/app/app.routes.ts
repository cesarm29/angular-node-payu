import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { ProductsComponent } from './pages/products.component';
import { SuccessComponent } from './pages/success.component';
import { CancelComponent } from './pages/cancel.component';
import { DashboardComponent } from './pages/dashboard.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'success', component: SuccessComponent },
  { path: 'cancel', component: CancelComponent },
  { path: 'dashboard', component: DashboardComponent },
];
