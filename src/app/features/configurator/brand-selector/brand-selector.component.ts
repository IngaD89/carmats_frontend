import { Component, OnInit, inject } from '@angular/core';
import { BrandService } from '../../../core/services/brand.service';
import { Brand } from '../../../core/models/brand';
import { ModelSelectorComponent } from '../model-selector/model-selector.component';
import { MatConfiguratorComponent } from '../mat-configurator/mat-configurator.component';

@Component({
  selector: 'app-brand-selector',
  imports: [
    ModelSelectorComponent,
    MatConfiguratorComponent
    ],
  templateUrl: './brand-selector.component.html',
  styleUrl: './brand-selector.component.css'
})
export class BrandSelectorComponent implements OnInit {

  private readonly brandService = inject(BrandService);

  brands: Brand[] = [];
  selectedBrandId: string | null = null;

  ngOnInit(): void {
    this.loadBrands();
  }

  private loadBrands(): void {
    this.brandService.findAll().subscribe({
      next: (brands) => {
        this.brands = brands;
      },
      error: (err) => {
        console.error('Error loading brands', err);
      }
    });
  }

  onBrandChange(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    const brandId = selectElement.value;

    this.selectedBrandId = brandId || null;

    console.log('Brand seleccionada:', this.selectedBrandId);
  }
}
