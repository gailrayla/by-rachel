import { Component } from '@angular/core';
import { RESULTS, TESTIMONIALS } from '../../portfolio';

@Component({
  selector: 'app-proof',
  standalone: true,
  templateUrl: './proof.html',
  styleUrl: './proof.scss',
})
export class ProofComponent {
  readonly testimonials = TESTIMONIALS;
  readonly results = RESULTS;
}
