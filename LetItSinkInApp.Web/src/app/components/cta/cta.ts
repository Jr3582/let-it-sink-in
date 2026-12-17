import { Component } from '@angular/core';
import { CtaBackground } from '../backgrounds/cta-background/cta-background';
import { RouterLink } from '@angular/router';


@Component({
  imports: [ CtaBackground, RouterLink ],
  selector: 'app-cta',
  styleUrl: './cta.css',
  templateUrl: './cta.html',
})
export class Cta {}
