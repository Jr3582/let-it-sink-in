import { Component } from '@angular/core';
import { About } from '../../components/about/about';

@Component({
  imports: [ About ],
  selector: 'app-about-page',
  styleUrl: './about-page.css',
  templateUrl: './about-page.html',
})
export class AboutPage {}
