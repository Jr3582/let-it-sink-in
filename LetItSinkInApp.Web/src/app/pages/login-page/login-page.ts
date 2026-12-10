import { Component } from '@angular/core';
import { Login } from '../../components/login/login';


@Component({
  imports: [ Login ],
  selector: 'app-login-page',
  styleUrl: './login-page.css',
  templateUrl: './login-page.html',
})
export class LoginPage {}

