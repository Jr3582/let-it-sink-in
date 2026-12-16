import { Component } from '@angular/core';
import { FeaturesBackground } from '../features-background/features-background';

@Component({
  imports: [],
  selector: 'app-login-background',
  styleUrl: './login-background.css',
  templateUrl: '../features-background/features-background.html',
})
export class LoginBackground extends FeaturesBackground {
  protected override widthSeg = 30;
  protected override heightSeg = 30;
}
