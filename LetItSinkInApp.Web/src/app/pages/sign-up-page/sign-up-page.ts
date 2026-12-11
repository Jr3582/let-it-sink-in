import { Component } from '@angular/core';
import { SignUp } from '../../components/sign-up/sign-up';

@Component({
  imports: [ SignUp ],
  selector: 'app-sign-up-page',
  styleUrl: './sign-up-page.css',
  templateUrl: './sign-up-page.html',
})
export class SignUpPage {}
