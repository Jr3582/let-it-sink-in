import { Component, computed, ElementRef, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SignUpBackground } from '../backgrounds/sign-up-background/sign-up-background';

@Component({
  imports: [ RouterLink, SignUpBackground ],
  selector: 'app-sign-up',
  styleUrl: './sign-up.css',
  templateUrl: './sign-up.html',
})
export class SignUp {
  email = signal('');
  emailTouched = signal(false);
  password = signal('');
  confirmPass = signal('');

  isLongEnough = computed(() => this.password().length >= 8);
  hasSpecialChar = computed(() => /[^A-Za-z0-9]/.test(this.password()));
  hasLowerCase = computed(() => /[a-z]/.test(this.password()));
  hasUpperCase = computed(() => /[A-Z]/.test(this.password()));
  hasNumber = computed(() => /[0-9]/.test(this.password()));
  doesItMatch = computed(() => this.password() === this.confirmPass());
  validEmail = computed(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email()));

  isValidLogin = computed(() => this.isLongEnough() && this.hasSpecialChar() && this.hasLowerCase() && this.hasUpperCase() && this.doesItMatch() && this.validEmail());
}
