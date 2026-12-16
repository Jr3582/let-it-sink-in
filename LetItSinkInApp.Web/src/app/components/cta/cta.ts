import { Component } from '@angular/core';
import { CtaBackground } from '../cta-background/cta-background';
import { RouterLink } from '@angular/router';
import { QotdBackground } from '../qotd-background/qotd-background';


@Component({
  imports: [ CtaBackground, RouterLink, QotdBackground ],
  selector: 'app-cta',
  styleUrl: './cta.css',
  templateUrl: './cta.html',
})
export class Cta {}
