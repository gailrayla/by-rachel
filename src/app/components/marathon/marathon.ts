import { Component } from '@angular/core';
import { CATEGORIES, ENQUIRY_URL } from '../../portfolio';
import { VideoCardComponent } from '../video-card/video-card';

@Component({
  selector: 'app-marathon',
  standalone: true,
  imports: [VideoCardComponent],
  templateUrl: './marathon.html',
  styleUrl: './marathon.scss',
})
export class MarathonComponent {
  readonly clips = CATEGORIES.flatMap((c) => c.videos).filter((v) => ['video18', 'video19'].includes(v.file));
  readonly enquiry = ENQUIRY_URL;
}
