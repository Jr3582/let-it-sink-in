import { Component } from '@angular/core';
import { Hero } from '../../components/hero/hero';
import { Features } from '../../components/features/features';
import { QuotePreview } from '../../components/quote-preview/quote-preview';
import { Cta } from '../../components/cta/cta';
import { Footer } from '../../components/footer/footer';
import { CtaBackground } from '../../components/cta-background/cta-background';

@Component({
  imports: [ Hero, Features, QuotePreview, Cta, Footer, CtaBackground ],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
