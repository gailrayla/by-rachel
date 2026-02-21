import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-marquee',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './marquee.html',
  styleUrl: './marquee.scss',
})
export class MarqueeComponent {
  items = ['Approachable', 'Fun', 'Lively', 'Smart', 'Creative', 'Strategic', 'Intentional'];
}
