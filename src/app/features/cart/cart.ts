import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  private readonly cartService = inject(CartService);

  cartItems = signal<any[]>([]);
  cartCount = signal(0);
  totalCartPrice = signal(0);

  constructor() {
    this.getCartItems();
  }

  getCartItems(): void {
    this.cartService.getCartItems().subscribe({
      next: (response) => {
        const cart = response.data;

        this.cartItems.set(cart?.products ?? []);
        this.cartCount.set(cart?.products?.reduce(
          (total: number, item: any) => total + item.count,
          0
        ) ?? 0);
        this.totalCartPrice.set(cart?.totalCartPrice ?? 0);
      },
      error: (error) => {
        console.error('Cart Error:', error);
      }
    });
  }
}
