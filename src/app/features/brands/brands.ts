import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BrandsService } from '../../core/services/brands.service';

@Component({
  selector: 'app-brands',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './brands.html',
  styleUrl: './brands.css',
})
export class Brands implements OnInit {
  private readonly _brandsService = inject(BrandsService);

  brands: any[] = [];
  selectedBrand: any = null;

  ngOnInit(): void {
    this._brandsService.getAllBrands().subscribe({
      next: (data) => {
        this.brands = data?.data ?? data;
      },
      error: (err) => {
        console.error('Error fetching brands:', err);
        this.brands = [];
      }
    });
  }

  openBrand(brand: any): void {
    this.selectedBrand = brand;
  }
}
