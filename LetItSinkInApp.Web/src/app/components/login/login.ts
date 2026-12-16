import { Component } from '@angular/core';
import { LoginBackground } from '../backgrounds/login-background/login-background';
import { RouterLink } from '@angular/router';

@Component({
  imports: [ LoginBackground, RouterLink ],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {

}
