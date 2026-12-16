import { Component } from '@angular/core';
import { QotdBackground } from '../qotd-background/qotd-background';
import { CtaBackground } from '../cta-background/cta-background';

@Component({
  imports: [ QotdBackground, CtaBackground ],
  selector: 'app-qotd',
  styleUrl: './qotd.css',
  templateUrl: './qotd.html',
})
export class Qotd {}
