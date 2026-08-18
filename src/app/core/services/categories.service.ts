import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CategoriesService {
  private readonly _httpClient = inject(HttpClient);

  getAllCategories() {
    return this._httpClient.get(`${environment.baseUrl}/api/v1/categories`);
  }

  getCategoryById(id: string) {
    return this._httpClient.get(`${environment.baseUrl}/api/v1/categories/${id}`);
  }
}
