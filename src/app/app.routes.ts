import { Routes } from '@angular/router';
import { AuthGuard } from './core/auth.guard';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent) },
  { 
    path: '', 
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'suppliers',
        loadComponent: () => import('./pages/suppliers/supplier-list/supplier-list.component').then(m => m.SupplierListComponent)
      },
      {
        path: 'suppliers/add',
        loadComponent: () => import('./pages/suppliers/supplier-form/supplier-form.component').then(m => m.SupplierFormComponent)
      },
      {
        path: 'suppliers/edit/:id',
        loadComponent: () => import('./pages/suppliers/supplier-form/supplier-form.component').then(m => m.SupplierFormComponent)
      },
      {
        path: 'buyers',
        loadComponent: () => import('./pages/buyers/buyer-list/buyer-list.component').then(m => m.BuyerListComponent)
      },
      {
        path: 'buyers/add',
        loadComponent: () => import('./pages/buyers/buyer-form/buyer-form.component').then(m => m.BuyerFormComponent)
      },
      {
        path: 'buyers/edit/:id',
        loadComponent: () => import('./pages/buyers/buyer-form/buyer-form.component').then(m => m.BuyerFormComponent)
      },
      {
        path: 'supply-entry',
        loadComponent: () => import('./pages/transactions/supply-entry/supply-entry.component').then(m => m.SupplyEntryComponent)
      },
      {
        path: 'sales-entry',
        loadComponent: () => import('./pages/transactions/sales-entry/sales-entry.component').then(m => m.SalesEntryComponent)
      },
      {
        path: 'payments',
        loadComponent: () => import('./pages/payments/payment-list/payment-list.component').then(m => m.PaymentListComponent)
      },
      {
        path: 'settings/users',
        loadComponent: () => import('./pages/settings/user-management/user-management.component').then(m => m.UserManagementComponent)
      }
    ]
  }
];
