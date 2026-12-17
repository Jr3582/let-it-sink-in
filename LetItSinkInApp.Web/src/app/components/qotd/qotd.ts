import { Component, inject } from '@angular/core';
import { QotdBackground } from '../backgrounds/qotd-background/qotd-background';
import { Quotes } from '../../services/quotes';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  imports: [ QotdBackground ],
  selector: 'app-qotd',
  styleUrl: './qotd.css',
  templateUrl: './qotd.html',
})
export class Qotd {
  private quotesService = inject(Quotes);
  quote = toSignal(this.quotesService.getToday());
}
