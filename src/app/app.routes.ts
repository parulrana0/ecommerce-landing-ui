import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Products} from './components/products/products';
import { Contact } from './components/contact/contact';
import { Login } from './components/login/login';

export const routes: Routes = [
     { path: 'home', component: Home },
     { path: 'products', component: Products },
     { path: 'contact', component: Contact },
     { path: 'login', component: Login },
     { path: '', redirectTo: 'home', pathMatch: 'full' }
];
