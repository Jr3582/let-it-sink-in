import { Component } from '@angular/core';
import { signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-quote-preview',
  styleUrl: './quote-preview.css',
  templateUrl: './quote-preview.html',
})
export class QuotePreview {
  index = signal(0);

  quotes = [
    { text: '"There Is Nothing Impossible To Him Who Will Try"', author: 'Alexander The Great', image:'/quote_images/alexander.jpg'},
    { text: '"Appear weak when you are strong, and strong when you are weak."', author: 'Sun Tzu, The Art Of War', image:'/quote_images/sun_tzu.jpg'},
    { text: '"In the middle of difficulty lies opportunity."', author: 'Albert Einstein', image:'/quote_images/albert.jpg'},
    { text: '"It may seem difficult at first, but everything is difficult at first."', author: 'Miyamoto Musashi', image:'/quote_images/musashi.jpeg'}
  ]

  next() {
    this.index.set((this.index() + 1) % this.quotes.length);
  }
  prev() {
    this.index.set((this.index() - 1 + this.quotes.length) % this.quotes.length);
  }

}
