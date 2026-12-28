import { Component } from '@angular/core';
import { ENQUIRY_URL, SERVICES } from '../../portfolio';

@Component({
  selector: 'app-services',
  standalone: true,
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class ServicesComponent {
  readonly services = SERVICES;
  readonly enquiry = ENQUIRY_URL;
}
