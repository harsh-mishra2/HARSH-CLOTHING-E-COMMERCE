
import { Routes } from '@angular/router';

import { Home } from '../pages/home/home';
import { ProductsDetails } from '../pages/products/products-details/products-details';
import { Login } from '../pages/auth/login/login';
import { Signup } from '../pages/auth/signup/signup';
import { authGuard } from '../core/gaurds/auth-gaurd';
import { PaymentSuccess } from '../pages/payment-success/payment-success';
import { ChangePassword } from '../pages/account/change-password/change-password';

export const routes: Routes = [

  {
    path: '',
    component: Home
  },

  {
    path: 'products/:id',
    component: ProductsDetails
  },

  {
    path: 'cart',
    loadComponent: () =>
      import('../pages/cart/cart').then(m => m.Cart)
  },

  {
    path: 'checkout',
    canActivate: [authGuard],
    loadComponent: () =>
      import('../pages/checkout/checkout')
        .then(m => m.Checkout)
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: 'signup',
    component: Signup
  },
  {
    path: 'payment-success',
    component: PaymentSuccess
  },

  {
  path: 'my-orders',
  canActivate: [authGuard],
  loadComponent: () =>
    import('../pages/my-orders/my-orders')
      .then(m => m.MyOrders)
},
{
  path: 'admin',
  canActivate: [authGuard],
  data: { role: 'STORE' },
  loadComponent: () =>
    import('../pages/admin/admin-dashboard/admin-dashboard')
      .then(m => m.AdminDashboard)
},
{
  path: 'admin/products',
  canActivate: [authGuard],
  data: { role: 'STORE' },
  loadComponent: () =>
    import('../pages/admin/product-management/product-management')
      .then(m => m.ProductManagement)
},
{
  path: 'admin/categories',
  canActivate: [authGuard],
  data: { role: 'STORE' },
  loadComponent: () =>
    import('../pages/admin/category-management/category-management')
      .then(m => m.CategoryManagement)
},
{
  path: 'admin/brands',
  canActivate: [authGuard],
  data: { role: 'STORE' },
  loadComponent: () =>
    import('../pages/admin/brand-management/brand-management')
      .then(m => m.BrandManagement)
},
{
  path: 'admin/inventory',
  canActivate: [authGuard],
  data: { role: 'STORE' },
  loadComponent: () =>
    import('../pages/admin/inventory-management/inventory-management')
      .then(m => m.InventoryManagement)
},
{
  path: 'admin/orders',
  canActivate: [authGuard],
  data: { role: 'STORE' },
  loadComponent: () =>
    import('../pages/admin/order-management/order-management')
      .then(m => m.OrderManagement)
},
{
  path: 'change-password',
  component: ChangePassword,
  canActivate: [authGuard]
},
  {
    path: '**',
    redirectTo: ''
  }

];
