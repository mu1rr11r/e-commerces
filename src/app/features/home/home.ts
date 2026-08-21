import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
 private readonly _productService = inject(ProductService);
 private readonly _cartService = inject(CartService);
 products = signal<any[]>([]);

  product = [
    {
      id: 1,
      name: 'Premium T-Shirt',
      category: 'Fashion',
      price: 29.99,
      oldPrice: 39.99,
      image: 'assets/images/home/product-1.jpg',
      rating: 4.8
    },
    {
      id: 2,
      name: 'Fresh Vegetables',
      category: 'Vegetables',
      price: 12.99,
      oldPrice: 16.99,
      image: 'assets/images/home/product-2.jpg',
      rating: 4.7
    },
    {
      id: 3,
      name: 'Fresh Fruits Basket',
      category: 'Fruits',
      price: 18.99,
      oldPrice: 24.99,
      image: 'assets/images/home/product-3.jpg',
      rating: 4.9
    },
    {
      id: 4,
      name: 'Classic Sneakers',
      category: 'Fashion',
      price: 59.99,
      oldPrice: 79.99,
      image: 'assets/images/home/product-4.jpg',
      rating: 4.6
    },
    {
      id: 5,
      name: 'Fresh Tomatoes',
      category: 'Vegetables',
      price: 7.99,
      oldPrice: 10.99,
      image: 'assets/images/home/product-5.jpg',
      rating: 4.5
    },
    {
      id: 6,
      name: 'Organic Apples',
      category: 'Fruits',
      price: 9.99,
      oldPrice: 13.99,
      image: 'assets/images/home/product-6.jpg',
      rating: 4.8
    },
    {
      id: 7,
      name: 'Casual Hoodie',
      category: 'Fashion',
      price: 44.99,
      oldPrice: 59.99,
      image: 'assets/images/home/product-7.jpg',
      rating: 4.7
    },
    {
      id: 8,
      name: 'Fresh Green Peppers',
      category: 'Vegetables',
      price: 6.99,
      oldPrice: 9.99,
      image: 'assets/images/home/product-8.jpg',
      rating: 4.6
    }
  ];
  constructor() {
    this.getProducts();
  }

  getProducts(): void {

    this._productService.getAllproducts().subscribe({

      next: (response) => {

        this.products.set(response.data ?? []);

      },

      error: (error) => {

        console.error('Products Error:', error);

      }

    });

  }

  
  addToCart(productId: string): void {

    this._cartService.addToCart(productId).subscribe({

      next: (response) => {

        console.log('Product added to cart:', response);

      },

      error: (error) => {

        console.error('Add to Cart Error:', error);

      }

    });

  }
}
