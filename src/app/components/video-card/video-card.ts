import { ChangeDetectorRef, Component, ElementRef, computed, inject, input, signal, viewChild } from '@angular/core';
import { Video } from '../../portfolio';

/** The card that is currently open, so only one video plays on the page. */
const activeCard = signal(0);
let nextId = 0;

export function stopVideos(): void {
  activeCard.set(0);
}

@Component({
  selector: 'app-video-card',
  standalone: true,
  templateUrl: './video-card.html',
  styleUrl: './video-card.scss',
})
export class VideoCardComponent {
  readonly video = input.required<Video>();
  readonly label = input<string>();

  private readonly id = ++nextId;
  private readonly changes = inject(ChangeDetectorRef);
  private readonly player = viewChild<ElementRef<HTMLVideoElement>>('player');

  readonly open = computed(() => activeCard() === this.id);
  readonly failed = signal(false);

  play(): void {
    this.failed.set(false);
    activeCard.set(this.id);
    // Render the player now so play() runs inside the tap, which mobile browsers require for sound.
    this.changes.detectChanges();
    const el = this.player()?.nativeElement;
    el?.focus({ preventScroll: true });
    // If the browser still refuses, the native controls stay available.
    el?.play().catch(() => {});
  }
}
