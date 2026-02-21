import { Component } from '@angular/core';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-audience',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './audience.html',
  styleUrl: './audience.scss',
})
export class AudienceComponent {
  painPoints = [
    'Posting without a clear strategy',
    'Redesigning your logo but still feeling misaligned',
    'Sending traffic to a website that doesn\'t convert',
    'Growing — but without direction',
  ];
}
