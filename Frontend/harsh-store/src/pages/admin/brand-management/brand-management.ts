
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { ProductService } from '../../../core/services/product.service';
import { Category } from '../../../app/models/category.model';

import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-brand-management',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './brand-management.html',
  styleUrl: './brand-management.css'
})
export class BrandManagement implements OnInit {

  brands: any[] = [];

  isLoading = false;
  errorMessage = '';

  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadBrands();
  }

  loadBrands(): void {

    this.isLoading = true;
    this.errorMessage = '';

    this.productService.getCategories()
      .pipe(
        finalize(() => {
          this.isLoading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({

        next: (response) => {

          console.log('Categories API:', response);

          const uniqueBrands = new Map<string, any>();

          const categories: Category[] = response.data ?? [];

          for (const category of categories) {

            for (const subCategory of category.subCategories ?? []) {

              for (const product of (subCategory as any).products ?? []) {

                const productBrands = product.brands ?? [];
                const countedBrands = new Set<string>();

                for (const brand of productBrands) {

                  const key = String(
                    brand.id ?? brand.name?.trim().toLowerCase()
                  );

                  if (!key || key === 'undefined') {
                    continue;
                  }

                  if (!uniqueBrands.has(key)) {

                    uniqueBrands.set(key, {
                      id: brand.id,
                      name: brand.name,
                      productCount: 0,
                      price: brand.price
                    });

                  }

                  // Count a product only once for each brand.
                  if (!countedBrands.has(key)) {

                    uniqueBrands.get(key).productCount++;

                    countedBrands.add(key);

                  }

                }

              }

            }

          }

          this.brands = Array.from(uniqueBrands.values());

          console.log('Unique Brands:', this.brands);

        },

        error: (error) => {

          console.error('Brand API Error:', error);

          this.errorMessage = 'Unable to load brands.';

        }

      });

  }
  getTotalProducts(): number {
  return this.brands.reduce(
    (total, brand) => total + brand.productCount,
    0
  );
}

}
