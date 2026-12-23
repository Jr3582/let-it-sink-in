import { Component, computed, inject, signal } from '@angular/core';
import { LoginBackground } from '../backgrounds/login-background/login-background';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';
import { UserLogin } from '../../models/auth';

@Component({
  imports: [ LoginBackground, RouterLink ],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private authService = inject(Auth);
  private router = inject(Router);
  username = signal('');
  password = signal('');
  errorMessage = signal('');
  hasValue = computed(() => this.username().length > 0 && this.password().length > 0);

  onSubmit() {
    const user: UserLogin = {
      username: this.username(),
      password: this.password(),
    }
    this.authService.login(user).subscribe({
      next: (res) => {this.router.navigate(['/main'])},
      error: (err) => {this.errorMessage.set(err.error)}
    })
  }
}
