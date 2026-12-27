import { Component, ElementRef, effect, signal, viewChild } from '@angular/core';
import { CATEGORIES, PHOTOS } from '../../portfolio';

@Component({
  selector: 'app-work',
  standalone: true,
  templateUrl: './work.html',
  styleUrl: './work.scss',
})
export class WorkComponent {
  readonly categories = CATEGORIES;
  readonly photos = PHOTOS;

  /** File name of the open video. Only one plays at a time. */
  readonly playing = signal<string | null>(null);

  private readonly player = viewChild<ElementRef<HTMLVideoElement>>('player');

  constructor() {
    // The play button is replaced by the video, so hand keyboard focus over to it.
    effect(() => this.player()?.nativeElement.focus({ preventScroll: true }));
  }
}
