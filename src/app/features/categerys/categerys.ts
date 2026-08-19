import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CategoriesService } from '../../core/services/categories.service';

@Component({
  selector: 'app-categerys',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './categerys.html',
  styleUrl: './categerys.css',
})
export class Categerys {

  private readonly _categoriesService = inject(CategoriesService);

  categories = signal<any[]>([]);
  selectedCategory = signal<any | null>(null);

  constructor() {
    this.getCategories();
  }

  getCategories(): void {

    this._categoriesService.getAllCategories().subscribe({

      next: (data: any) => {

        this.categories.set(data?.data ?? data ?? []);

      },

      error: (err) => {

        console.error('Categories Error:', err);

        this.categories.set([]);

      }

    });

  }

  openCategory(category: any): void {
    this.selectedCategory.set(category);
  }
}