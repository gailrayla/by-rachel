import { Component } from '@angular/core';
import { FeaturedComponent } from './components/featured/featured';
import { ServicesComponent } from './components/services/services';
import { MarathonComponent } from './components/marathon/marathon';
import { ProofComponent } from './components/proof/proof';
import { NavComponent } from './components/nav/nav';
import { HeroComponent } from './components/hero/hero';
import { BrandsComponent } from './components/brands/brands';
import { WorkComponent } from './components/work/work';
import { AboutComponent } from './components/about/about';
import { ContactComponent } from './components/contact/contact';
import { FooterComponent } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavComponent,
    ProofComponent,
    MarathonComponent,
    ServicesComponent,
    FeaturedComponent,
    HeroComponent,
    BrandsComponent,
    WorkComponent,
    AboutComponent,
    ContactComponent,
    FooterComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class AppComponent {}
