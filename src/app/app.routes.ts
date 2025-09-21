import { Routes } from '@angular/router';

// Importa tus páginas
import { Home } from './pages/home/home';
import { Products } from './pages/products/products';
import { ProductDetail } from './pages/product-detail/product-detail';
import { Cart } from './pages/cart/cart';
import { Checkout } from './pages/checkout/checkout';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { AgeVerify } from './components/age-verify/age-verify';

// Guard para verificar edad
import { AgeGuard } from './guards/age-guard';

export const routes: Routes = [
  { path: '', component: Home },                      // /
  { path: 'products', component: Products},          // /products
  { path: 'product/:id', component: ProductDetail },  // /product/123
  { path: 'cart', component: Cart},                  // /cart
  { path: 'checkout', component: Checkout, canActivate: [AgeGuard] }, // checkout protegido
  { path: 'about', component: About },                // /about
  { path: 'contact', component: Contact },            // /contact
  { path: 'age-verify', component: AgeVerify},       // verificación de edad
  { path: '**', redirectTo: '' }                               // rutas inválidas → Home
];