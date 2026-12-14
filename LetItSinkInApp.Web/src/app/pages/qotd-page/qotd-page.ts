import { Component } from '@angular/core';
import { Qotd } from '../../components/qotd/qotd';

@Component({
  imports: [ Qotd ],
  selector: 'app-qotd-page',
  styleUrl: './qotd-page.css',
  templateUrl: './qotd-page.html',
})
export class QotdPage {}
