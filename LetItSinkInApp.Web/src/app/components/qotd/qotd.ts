import { Component, inject, signal } from '@angular/core';
import { QotdBackground } from '../backgrounds/qotd-background/qotd-background';
import { Quotes } from '../../services/quotes';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';

@Component({
  imports: [ QotdBackground ],
  selector: 'app-qotd',
  styleUrl: './qotd.css',
  templateUrl: './qotd.html',
})
export class Qotd {
  private quotesService = inject(Quotes);
  error = signal(false);

  quote = toSignal(
    this.quotesService.getToday().pipe(
      catchError(() => {
        this.error.set(true);
        return of(undefined);
      })
    )
  );
}
