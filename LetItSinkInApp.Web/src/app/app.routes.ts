import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { LoginPage } from './pages/login-page/login-page';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'login', component: LoginPage }
];
