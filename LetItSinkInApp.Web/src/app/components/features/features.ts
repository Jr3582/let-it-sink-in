import { Component } from '@angular/core';
import { FeaturesBackground } from '../backgrounds/features-background/features-background';


@Component({
  imports: [ FeaturesBackground ],
  selector: 'app-features',
  styleUrl: './features.css',
  templateUrl: './features.html',
})
export class Features {}
