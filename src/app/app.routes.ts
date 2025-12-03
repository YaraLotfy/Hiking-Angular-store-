import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home-page.component';
import { ProductsPageComponent } from './pages/products-page.component';
import { ProductDetailPageComponent } from './pages/product-detail-page.component';
import { CartPageComponent } from './pages/cart-page.component';
import { LoginPageComponent } from './pages/login-page.component';
import { RegisterPageComponent } from './pages/register-page.component';
import { AccountPageComponent } from './pages/account-page.component';
import { authGuard } from './guards/auth.guard';
import { guestGuard } from './guards/guest.guard';

export const appRoutes: Routes = [
  { path: '', component: HomePageComponent, title: 'Hiking Store | Home' },
  { path: 'products', component: ProductsPageComponent, title: 'Shop gear' },
  { path: 'products/:id', component: ProductDetailPageComponent, title: 'Product details' },
  { path: 'cart', component: CartPageComponent, canActivate: [authGuard], title: 'Your cart' },
  { path: 'login', component: LoginPageComponent, canActivate: [guestGuard], title: 'Login' },
  { path: 'register', component: RegisterPageComponent, canActivate: [guestGuard], title: 'Register' },
  { path: 'account', component: AccountPageComponent, canActivate: [authGuard], title: 'Account' },
  { path: '**', redirectTo: '' }
];
