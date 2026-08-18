import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-dateiles',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dateiles.html',
  styleUrl: './dateiles.css',
})
export class Dateiles implements OnInit {
  private readonly _productService = inject(ProductService);
  private readonly _activatedRoute = inject(ActivatedRoute);

  product: any = null;
  gallery: string[] = [];
  selectedImage = '';

  ngOnInit(): void {
    this._activatedRoute.paramMap.subscribe((params) => {
      const id = params.get('id');

      if (!id) {
        this.product = null;
        this.gallery = [];
        this.selectedImage = '';
        return;
      }

      this._productService.getProductById(id).subscribe({
        next: (data) => {
          this.product = data?.data ?? data;
          const images = this.product?.images ?? [];
          this.gallery = images.length ? images : [this.product?.imageCover].filter(Boolean);
          this.selectedImage = this.gallery[0] ?? this.product?.imageCover ?? '';
        },
        error: (err) => {
          console.error(err);
          this.product = null;
          this.gallery = [];
          this.selectedImage = '';
        }
      });
    });
  }

  setSelectedImage(image: string): void {
    this.selectedImage = image;
  }

  nextImage(): void {
    if (!this.gallery.length) return;

    const currentIndex = this.gallery.indexOf(this.selectedImage);
    const nextIndex = currentIndex >= this.gallery.length - 1 ? 0 : currentIndex + 1;
    this.selectedImage = this.gallery[nextIndex];
  }

  prevImage(): void {
    if (!this.gallery.length) return;

    const currentIndex = this.gallery.indexOf(this.selectedImage);
    const prevIndex = currentIndex <= 0 ? this.gallery.length - 1 : currentIndex - 1;
    this.selectedImage = this.gallery[prevIndex];
  }
}

