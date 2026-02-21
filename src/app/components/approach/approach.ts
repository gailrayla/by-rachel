import { Component } from '@angular/core';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-approach',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './approach.html',
  styleUrl: './approach.scss',
})
export class ApproachComponent {
  steps = [
    { num: 1, title: 'Discover', desc: 'We clarify your positioning and direction.' },
    { num: 2, title: 'Design', desc: 'We build your brand and digital foundation.' },
    { num: 3, title: 'Launch', desc: 'We bring everything to life with intention.' },
    { num: 4, title: 'Grow', desc: 'We support ongoing momentum through strategic marketing.' },
  ];
}
