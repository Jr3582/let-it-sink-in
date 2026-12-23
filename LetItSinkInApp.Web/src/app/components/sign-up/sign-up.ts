import { Component, computed, ElementRef, inject, signal, viewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { SignUpBackground } from '../backgrounds/sign-up-background/sign-up-background';
import { Auth } from '../../services/auth';
import { Register } from '../../models/auth';

@Component({
  imports: [ RouterLink, SignUpBackground ],
  selector: 'app-sign-up',
  styleUrl: './sign-up.css',
  templateUrl: './sign-up.html',
})
export class SignUp {
  private authService = inject(Auth);
  private router = inject(Router);
  username = signal('');
  email = signal('');
  emailTouched = signal(false);
  password = signal('');
  confirmPass = signal('');
  errorMessage = signal('');
  

  isLongEnough = computed(() => this.password().length >= 8);
  hasSpecialChar = computed(() => /[^A-Za-z0-9]/.test(this.password()));
  hasLowerCase = computed(() => /[a-z]/.test(this.password()));
  hasUpperCase = computed(() => /[A-Z]/.test(this.password()));
  hasNumber = computed(() => /[0-9]/.test(this.password()));
  doesItMatch = computed(() => this.password() === this.confirmPass());
  validEmail = computed(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email()));

  isValidLogin = computed(() => this.isLongEnough() && this.hasSpecialChar() && this.hasLowerCase() && this.hasUpperCase() && this.doesItMatch() && this.validEmail());

  onSubmit() {
    if(!this.isValidLogin()) {
      this.errorMessage.set('Not valid login'); 
      return;
    }
    const user: Register = {
      username: this.username(),
      password: this.password(),
      email: this.email(),
    }
    this.authService.register(user).subscribe({
      next: (res) => {this.router.navigate(['/login'])},
      error: (err) => {this.errorMessage.set(err.error)}
    })
  }

}
