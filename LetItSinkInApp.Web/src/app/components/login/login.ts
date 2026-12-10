import { Component } from '@angular/core';
import { LoginBackground } from '../login-background/login-background';

@Component({
  imports: [ LoginBackground ],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {

}
