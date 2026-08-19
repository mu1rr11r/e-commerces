import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Cart } from './features/cart/cart';
import { Shop } from './features/shop/shop';
import { Login } from './features/login/login';
import { Register } from './features/register/register';
import { Wishlist } from './features/wishlist/wishlist';
import { Brands } from './features/brands/brands';
import { Categerys } from './features/categerys/categerys';
import { Dateiles } from './features/dateiles/dateiles';
import { Notfound } from './features/notfound/notfound';
import { authGuard } from './core/auth/guards/auth.guard';


export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },

  {
    path: 'home',
    loadComponent: () =>
      import('./features/home/home').then(m => m.Home)
  },

  {
    path: 'shop',
    loadComponent: () =>
      import('./features/shop/shop').then(m => m.Shop)
  },

  {
    path: 'cart',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/cart/cart').then(m => m.Cart)
  },

  {
    path: 'wishlist',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/wishlist/wishlist').then(m => m.Wishlist)
  },

  {
    path: 'brands',
    loadComponent: () =>
      import('./features/brands/brands').then(m => m.Brands)
  },

  {
    path: 'categories',
    loadComponent: () =>
      import('./features/categerys/categerys').then(m => m.Categerys)
  },

  {
    path: 'product/:id',
    loadComponent: () =>
      import('./features/dateiles/dateiles').then(m => m.Dateiles)
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./features/login/login').then(m => m.Login)
  },

  {
    path: 'register',
    loadComponent: () =>
      import('./features/register/register').then(m => m.Register)
  },

  {
    path: 'forgot-password',
    loadComponent: () =>
      import('./features/forgetpasword/forgetpasword').then(m => m.Forgetpasword)
  },

  {
    path: 'forget-password',
    redirectTo: 'forgot-password',
    pathMatch: 'full'
  },

  {
    path: '404',
    loadComponent: () =>
      import('./features/notfound/notfound').then(m => m.Notfound)
  },

  {
    path: '**',
    redirectTo: '404'
  }
];