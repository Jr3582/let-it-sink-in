import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';


@Component({
  imports: [ RouterLink ],
  selector: 'app-hero',
  styleUrl: './hero.css',
  templateUrl: './hero.html',
})
export class Hero {
  index = signal(0);

  reviews = [
    { stars: 4, name: 'John D.', review: `"My plumber said this was the deepest thing he's ever seen. He meant the quotes. I think."`, pfp: '/pfp_images/john_d_pfp.jpeg', date: '12-06-2026'},
    { stars: 4, name: 'Dan G.', review: `"Showed the quotes to my dog. Now he's too enlightened to fetch."`, pfp: '/pfp_images/dan_g_pfp.jpeg', date: '09-05-2026'},
    { stars: 5, name: 'Rick M.', review: `"Read one quote and cancelled my midlife crisis. Saved me a convertible."`, pfp: '/pfp_images/rick_m_pfp.jpeg', date: '04-07-2026'}
  ]

  starArray(count: number) {
    return Array.from({ length: count });
  }
}
