import { Component } from '@angular/core';
import { CtaBackground } from '../backgrounds/cta-background/cta-background';
import { RouterLink } from '@angular/router';
import { QotdBackground } from '../backgrounds/qotd-background/qotd-background';


@Component({
  imports: [ CtaBackground, RouterLink, QotdBackground ],
  selector: 'app-cta',
  styleUrl: './cta.css',
  templateUrl: './cta.html',
})
export class Cta {}
