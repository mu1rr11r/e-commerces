import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BrandsService } from '../../core/services/brands.service';

@Component({
  selector: 'app-brands',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './brands.html',
  styleUrl: './brands.css',
})
export class Brands {
  private readonly _brandsService = inject(BrandsService);

  brands = signal<any[]>([]);
  selectedBrand = signal<any | null>(null);

  constructor() {
    this._brandsService.getAllBrands().subscribe({
      next: (data) => {
        this.brands.set(data?.data ?? data ?? []);
      },
      error: (err) => {
        console.error('Error fetching brands:', err);
        this.brands.set([]);
      }
    });
  }

  openBrand(brand: any): void {
    this.selectedBrand.set(brand);
  }
}
