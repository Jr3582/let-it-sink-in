import { Component } from '@angular/core';
import { CtaBackground } from '../cta-background/cta-background';


@Component({
  imports: [ CtaBackground ],
  selector: 'app-cta',
  styleUrl: './cta.css',
  templateUrl: './cta.html',
})
export class Cta {}
