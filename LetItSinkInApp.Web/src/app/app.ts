import { Component, signal, inject, computed } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd  } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { Navbar } from './components/navbar/navbar';
import { filter, map } from 'rxjs';
import { MainNavbar } from './components/main-navbar/main-navbar';

@Component({
  imports: [RouterOutlet, Navbar, MainNavbar],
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
  hiddenNavRoutes = ['/login', '/sign-up', '/main'];
  hiddenMainNavRoutes = ['/', '/qotd', '/about', '/login', '/sign-up'];


  showNavbar = computed(() => 
    !this.hiddenNavRoutes.includes(this.currentUrl())
  )

  showMainNavbar = computed(() => 
    !this.hiddenMainNavRoutes.includes(this.currentUrl())
  )

  protected readonly title = signal('LetItSinkInApp.Web');
}
