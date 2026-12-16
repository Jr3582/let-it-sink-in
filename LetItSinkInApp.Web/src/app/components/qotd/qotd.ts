import { Component } from '@angular/core';
import { QotdBackground } from '../backgrounds/qotd-background/qotd-background';
import { CtaBackground } from '../backgrounds/cta-background/cta-background';

@Component({
  imports: [ QotdBackground, CtaBackground ],
  selector: 'app-qotd',
  styleUrl: './qotd.css',
  templateUrl: './qotd.html',
})
export class Qotd {}
