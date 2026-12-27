import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { LoginPage } from './pages/login-page/login-page';
import { SignUpPage } from './pages/sign-up-page/sign-up-page';
import { AboutPage } from './pages/about-page/about-page';
import { QotdPage } from './pages/qotd-page/qotd-page';
import { MainPage } from './pages/main-page/main-page';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'login', component: LoginPage },
    { path: 'sign-up', component: SignUpPage },
    { path: 'about', component: AboutPage },
    { path: 'qotd', component: QotdPage },
    { path: 'main', component: MainPage, canActivate: [authGuard]},
];
