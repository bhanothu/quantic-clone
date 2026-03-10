import { Component } from '@angular/core';
import { NavbarComponent } from './navbar/navbar';
import { HeroComponent } from './hero/hero';
import { FeaturesComponent } from './features/features';
import { FooterComponent } from './footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, HeroComponent, FeaturesComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'quantic-clone';
}