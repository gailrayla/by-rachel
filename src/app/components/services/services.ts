import { Component } from '@angular/core';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class ServicesComponent {
  services = [
    {
      number: '01',
      title: 'Brand & Strategy Foundations',
      desc: 'For new businesses or those ready to reposition.',
      items: ['Your audience', 'Your messaging', 'Your positioning', 'Your brand identity'],
      tagline: 'This is where growth begins.',
    },
    {
      number: '02',
      title: 'Strategic Website Design',
      desc: 'Conversion-focused websites designed to reflect your brand and guide your audience toward action.',
      items: [],
      tagline: 'Strategy-led. Custom designed. Built to grow with you.',
    },
    {
      number: '03',
      title: 'Ongoing Marketing & Content',
      desc: 'For brands who want continued momentum.',
      items: [],
      tagline: 'Strategic content and marketing systems that align with your positioning — not random posts.',
    },
  ];
}
