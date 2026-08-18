import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CategoriesService } from '../../core/services/categories.service';

@Component({
  selector: 'app-categerys',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './categerys.html',
  styleUrl: './categerys.css',
})
export class Categerys implements OnInit {
  private readonly _categoriesService = inject(CategoriesService);

  categories: any[] = [];
  selectedCategory: any = null;

  ngOnInit(): void {
    this._categoriesService.getAllCategories().subscribe({
      next: (data: any) => {
        this.categories = data?.data ?? data;
      },
      error: (err) => {
        console.error(err);
        this.categories = [];
      }
    });
  }

  openCategory(category: any): void {
    this.selectedCategory = category;
  }
}


