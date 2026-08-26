import { Component, Input, OnChanges, SimpleChanges, inject } from '@angular/core';
import { Model } from '../../../core/models/model';
import { ModelService } from '../../../core/services/model.service';

@Component({
  selector: 'app-model-selector',
  imports: [],
  templateUrl: './model-selector.component.html',
  styleUrl: './model-selector.component.css'
})
export class ModelSelectorComponent implements OnChanges {

  @Input() brandId: string | null = null;

  private readonly modelService = inject(ModelService);

  models: Model[] = [];
  selectedModelId: string = '';

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['brandId']) {

      this.selectedModelId = '';

      if (this.brandId) {
        this.loadModels();
      } else {
        this.models = [];
      }
    }
  }

  onModelChange(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    this.selectedModelId = selectElement.value;
  }

  private loadModels(): void {
    this.modelService.findByBrandId(this.brandId!).subscribe({
      next: (models) => {
        this.models = models;
      },
      error: (err) => {
        console.error('Error loading models', err);
      }
    });
  }
}
