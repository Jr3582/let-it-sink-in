import { Component } from '@angular/core';
import { Hero } from '../../components/hero/hero';
import { Features } from '../../components/features/features';
import { QuotePreview } from '../../components/quote-preview/quote-preview';

@Component({
  imports: [ Hero, Features, QuotePreview ],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
