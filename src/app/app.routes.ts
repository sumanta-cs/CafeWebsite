import { Routes } from '@angular/router';
import { Menu } from './pages/menu/menu';
import {  CartComponent } from './pages/cart/cart';
import {  AdminComponent } from './pages/admin/admin';
import { LoginComponent } from './pages/login/login';
import { authGuard }
from './guards/auth-guard';

export const routes: Routes = [

    {
        path: '',
        component: Menu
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
}
];
