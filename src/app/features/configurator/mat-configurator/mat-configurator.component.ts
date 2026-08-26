import { Component, OnInit, inject } from '@angular/core';
import { Color } from '../../../core/models/color';
import { ColorService } from '../../../core/services/color.service';

@Component({
  selector: 'app-mat-configurator',
  imports: [],
  templateUrl: './mat-configurator.component.html',
  styleUrl: './mat-configurator.component.css'
})
export class MatConfiguratorComponent implements OnInit {

  private readonly colorService = inject(ColorService);

  colors: Color[] = [];

  selectedMainColorId: string | null = null;
  selectedBorderColorId: string | null = null;
  selectedHeelPadColorId: string | null = null;

  includeHeelPad = true;

  ngOnInit(): void {
    this.loadColors();
  }

  private loadColors(): void {
    this.colorService.findAll().subscribe({
      next: (colors) => {
        this.colors = colors;

        const black = colors.find(
          color => color.colorCode === 'BLACK'
        );

        if (black) {
          this.selectedMainColorId = black.id;
          this.selectedBorderColorId = black.id;
          this.selectedHeelPadColorId = black.id;
        }
      },
      error: (err) => {
        console.error('Error loading colors', err);
      }
    });
  }

  onMainColorSelect(colorId: string): void {
    this.selectedMainColorId = colorId;

    // Por defecto, la talonera sigue el color de la goma
    this.selectedHeelPadColorId = colorId;
  }

  onBorderColorSelect(colorId: string): void {
    this.selectedBorderColorId = colorId;
  }

  onHeelPadToggle(event: Event): void {
    const checkbox = event.target as HTMLInputElement;
    this.includeHeelPad = checkbox.checked;
  }

  onHeelPadColorSelect(colorId: string): void {
    this.selectedHeelPadColorId = colorId;
  }

  getColorName(colorId: string | null): string {
    const color = this.colors.find(
      color => color.id === colorId
    );

    return color ? color.name : '';
  }

  isHeelPadColorCustomized(): boolean {
    return this.includeHeelPad
      && this.selectedHeelPadColorId !== null
      && this.selectedMainColorId !== null
      && this.selectedHeelPadColorId !== this.selectedMainColorId;
  }
}
