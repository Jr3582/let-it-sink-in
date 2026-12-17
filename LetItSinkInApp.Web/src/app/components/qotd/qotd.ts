import { Component, computed, inject } from '@angular/core';
import { QotdBackground } from '../backgrounds/qotd-background/qotd-background';
import { Posts } from '../../services/posts';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  imports: [ QotdBackground ],
  selector: 'app-qotd',
  styleUrl: './qotd.css',
  templateUrl: './qotd.html',
})
export class Qotd {
  private postsService = inject(Posts);
  posts = toSignal(this.postsService.getPosts(), { initialValue: [] });

  quote = computed(() => {
    const MS_TO_DAY = 24 * 60 * 60 * 1000
    const list = this.posts();
    const offsetMs = new Date().getTimezoneOffset() * 60 * 1000;
    const localTime = Date.now() - offsetMs;
    const dayNumber = Math.floor(localTime / MS_TO_DAY);
    const qotdIndex = dayNumber % list.length;
    return list[qotdIndex]; 
  });
}
