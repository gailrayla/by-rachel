import { Component } from '@angular/core';
import { BRANDS } from '../../portfolio';

@Component({
  selector: 'app-brands',
  standalone: true,
  templateUrl: './brands.html',
  styleUrl: './brands.scss',
})
export class BrandsComponent {
  readonly brands = BRANDS;
}
