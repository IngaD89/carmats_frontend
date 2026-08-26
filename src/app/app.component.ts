import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BrandSelectorComponent } from './features/configurator/brand-selector/brand-selector.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    BrandSelectorComponent
    ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'carmats-frontend';
}
