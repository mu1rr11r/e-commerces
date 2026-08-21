import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class CartService {

  private readonly httpClient = inject(HttpClient);

  addToCart(productId: string): Observable<any> {

    const token = localStorage.getItem('token');

    const headers = new HttpHeaders({
      token: token || ''
    });

    return this.httpClient.post(
      `${environment.baseUrl}/api/v2/cart`,
      {
        productId: productId
      },
      {
        headers: headers
      }
    );
  }
  getCartItems(): Observable<any> {

    const token = localStorage.getItem('token');

    const headers = new HttpHeaders({
      token: token || ''
    });

    return this.httpClient.get(
      `${environment.baseUrl}/api/v2/cart`,
      {
        headers: headers
      }
    );
  }
}