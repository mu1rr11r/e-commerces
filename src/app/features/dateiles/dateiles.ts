import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-dateiles',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dateiles.html',
  styleUrl: './dateiles.css',
})
export class Dateiles {
  private readonly _productService = inject(ProductService);
  private readonly _activatedRoute = inject(ActivatedRoute);

  product = signal<any | null>(null);
  gallery = signal<string[]>([]);
  selectedImage = signal('');

  constructor() {
    this._activatedRoute.paramMap.subscribe((params) => {
      const id = params.get('id');

      if (!id) {
        this.product.set(null);
        this.gallery.set([]);
        this.selectedImage.set('');
        return;
      }

      this._productService.getProductById(id).subscribe({
        next: (data) => {
          const product = data?.data ?? data;
          const images = product?.images ?? [];
          const gallery = images.length ? images : [product?.imageCover].filter(Boolean);
          this.product.set(product);
          this.gallery.set(gallery);
          this.selectedImage.set(gallery[0] ?? product?.imageCover ?? '');
        },
        error: (err) => {
          console.error(err);
          this.product.set(null);
          this.gallery.set([]);
          this.selectedImage.set('');
        }
      });
    });
  }

  setSelectedImage(image: string): void {
    this.selectedImage.set(image);
  }

  nextImage(): void {
    const gallery = this.gallery();
    if (!gallery.length) return;

    const currentIndex = gallery.indexOf(this.selectedImage());
    const nextIndex = currentIndex >= gallery.length - 1 ? 0 : currentIndex + 1;
    this.selectedImage.set(gallery[nextIndex]);
  }

  prevImage(): void {
    const gallery = this.gallery();
    if (!gallery.length) return;

    const currentIndex = gallery.indexOf(this.selectedImage());
    const prevIndex = currentIndex <= 0 ? gallery.length - 1 : currentIndex - 1;
    this.selectedImage.set(gallery[prevIndex]);
  }
}

