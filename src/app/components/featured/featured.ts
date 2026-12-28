import { Component } from '@angular/core';
import { ENQUIRY_URL, FEATURED } from '../../portfolio';
import { VideoCardComponent } from '../video-card/video-card';

@Component({
  selector: 'app-featured',
  standalone: true,
  imports: [VideoCardComponent],
  templateUrl: './featured.html',
  styleUrl: './featured.scss',
})
export class FeaturedComponent {
  readonly featured = FEATURED;
  readonly enquiry = ENQUIRY_URL;
}
