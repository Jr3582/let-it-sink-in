import { Component, signal, inject, computed } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd  } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { Navbar } from './components/navbar/navbar';
import { filter, map } from 'rxjs';

@Component({
  imports: [RouterOutlet, Navbar],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private router = inject(Router);
  currentUrl = toSignal(
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      map(e => (e as NavigationEnd).urlAfterRedirects)
    ),
    { initialValue: this.router.url }
  )

  showNavbar = computed(() => 
    this.currentUrl() !== '/login' && this.currentUrl() !== '/sign-up' && this.currentUrl() !== '/main'
  )

  protected readonly title = signal('LetItSinkInApp.Web');
}
