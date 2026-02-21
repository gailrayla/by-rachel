import { Component, ElementRef, ViewChildren, QueryList } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class HeroComponent {
  @ViewChildren('card') cardElements!: QueryList<ElementRef<HTMLElement>>;

  private maxZ = 3;

  bringToFront(index: number): void {
    const el = this.cardElements.toArray()[index]?.nativeElement;
    if (!el) return;
    el.style.zIndex = String(++this.maxZ);
  }

  scrollTo(event: Event, target: string): void {
    event.preventDefault();
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
