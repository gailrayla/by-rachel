import { Component, ElementRef, signal, viewChildren } from '@angular/core';
import { CATEGORIES, PHOTOS } from '../../portfolio';
import { VideoCardComponent, stopVideos } from '../video-card/video-card';

@Component({
  selector: 'app-work',
  standalone: true,
  imports: [VideoCardComponent],
  templateUrl: './work.html',
  styleUrl: './work.scss',
})
export class WorkComponent {
  readonly categories = CATEGORIES;
  readonly photos = PHOTOS;
  readonly tabs = [...CATEGORIES.map((c) => c.name), 'Photography'];
  readonly selected = signal(0);

  private readonly tabButtons = viewChildren<ElementRef<HTMLButtonElement>>('tab');

  select(index: number): void {
    stopVideos();
    this.selected.set(index);
  }

  onKey(event: KeyboardEvent): void {
    const last = this.tabs.length - 1;
    const i = this.selected();
    const next = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    this.select(next);
    this.tabButtons()[next].nativeElement.focus();
  }
}
