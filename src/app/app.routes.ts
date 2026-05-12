import { Routes } from '@angular/router';
import { Menu } from './pages/menu/menu';
import {  CartComponent } from './pages/cart/cart';
import {  AdminComponent } from './pages/admin/admin';
import { LoginComponent } from './pages/login/login';
import { authGuard } from './guards/auth-guard';
import { Checkout } from './pages/checkout/checkout';
import { Orders } from './pages/orders/orders';
import { TrackOrder } from './pages/track-order/track-order';
import { Dashboard } from './pages/dashboard/dashboard';
import { Home } from './pages/home/home';
import { CustomerRegister } from './pages/customer-register/customer-register';

export const routes: Routes = [

    {
        path: '',
        component: Home
    },
    {
        path: 'cart',
        component: CartComponent
    },
    {
    path: 'admin',
    component: AdminComponent,
    canActivate: [authGuard]
},
{
    path: 'login',
    component: LoginComponent
},
{
    path: 'checkout',
    component: Checkout
},
{
    path: 'orders',
    component: Orders,
    canActivate: [authGuard]
},
{
    path: 'track-order',
    component: TrackOrder
},
{
    
  path: 'dashboard',
  component: Dashboard,
  canActivate: [authGuard]

},
{
    path: 'menu',
    component: Menu
},

{
  path: 'customer-register',
  component: CustomerRegister
}
];
