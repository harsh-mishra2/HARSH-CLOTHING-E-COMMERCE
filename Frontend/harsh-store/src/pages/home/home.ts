
import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectorRef
} from '@angular/core';

import { Router, RouterLink } from '@angular/router';

import { Subject, of } from 'rxjs';

import {
  debounceTime,
  distinctUntilChanged,
  switchMap,
  catchError,
  finalize,
  takeUntil
} from 'rxjs/operators';

import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';

import { Category } from '../../app/models/category.model';

import {
  SearchProduct,
  StoreProduct
} from '../../app/models/product.model';
import { AuthService } from '../../core/services/auth';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit, OnDestroy {

  categories: Category[] = [];

  products: StoreProduct[] = [];
  displayedProducts: StoreProduct[] = [];
  searchResults: StoreProduct[] = [];

  searchTerm = '';
  selectedCategory = 'All';

  isLoading = false;
  isSearching = false;
  errorMessage = '';

  // CART COUNT
  cartCount = 0;

 isLoggedIn = false;

 isStoreUser = false;

  private searchSubject = new Subject<string>();
  private destroy$ = new Subject<void>();

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private authService: AuthService
  ) {}

  ngOnInit(): void {

  this.getCategories();
  this.initializeSearch();

 this.authService.isLoggedIn$
  .pipe(takeUntil(this.destroy$))
  .subscribe(status => {

    this.isLoggedIn = status;

    const role = this.authService.getUserRole()?.toUpperCase();

    this.isStoreUser = status &&
      (role === 'STORE' || role === 'ROLE_STORE');

    if (status) {
      this.loadCartCount();
    } else {
      this.cartCount = 0;
    }

    this.cdr.detectChanges();
  });



  }

  ngOnDestroy(): void {

    this.destroy$.next();
    this.destroy$.complete();

  }

  // LOAD CART COUNT
  loadCartCount(): void {

    try {

      this.cartService.getCart()
        .pipe(takeUntil(this.destroy$))
        .subscribe({

          next: (response) => {

            const cart = response.data ?? response;
            const items = cart.items ?? [];

            this.cartCount = items.reduce(
              (total: number, item: any) =>
                total + Number(item.quantity || 0),
              0
            );

            this.cdr.detectChanges();

          },

          error: (error) => {

            console.error('Cart Count Error:', error);

            this.cartCount = 0;
            this.cdr.detectChanges();

          }

        });

    } catch (error) {

      this.cartCount = 0;

    }

  }

  // INITIALIZE SEARCH
  initializeSearch(): void {

    this.searchSubject.pipe(

      debounceTime(300),
      distinctUntilChanged(),
      takeUntil(this.destroy$),

      switchMap(keyword => {

        if (!keyword.trim()) {

          this.isSearching = false;
          return of(null);

        }

        this.isSearching = true;

        return this.productService.searchProducts(keyword).pipe(

          catchError(error => {

            console.error('Search API Error:', error);

            return of({
              data: [],
              message: 'Search failed',
              status: 500
            });

          }),

          finalize(() => {

            this.isSearching = false;

          })

        );

      })

    ).subscribe(response => {

      if (response === null) {

        this.searchResults = [];
        this.applyFilters();
        return;

      }

      this.searchResults = this.convertSearchResults(
        response.data ?? []
      );

      this.applyFilters();

    });

  }

  // FETCH CATEGORIES
  getCategories(): void {

    this.isLoading = true;
    this.errorMessage = '';

    this.productService.getCategories().pipe(

      finalize(() => {

        this.isLoading = false;

      })

    ).subscribe({

      next: response => {

        this.categories = response.data ?? [];

        this.loadProducts();

        this.isLoading = false;

        this.cdr.markForCheck();

      },

      error: error => {

        console.error('Category API Error:', error);

        this.errorMessage = 'Unable to load products.';

        this.cdr.markForCheck();

      }

    });

  }

  // CONVERT SEARCH RESPONSE
  convertSearchResults(data: SearchProduct[]): StoreProduct[] {

    const result: StoreProduct[] = [];

    for (const product of data) {

      const subCategory = product.subCategory;

      const category = this.categories.find(cat =>
        cat.subCategories?.some(
          sub => sub.id === subCategory.id
        )
      );

      const brands = product.brands ?? [];

      if (brands.length > 0) {

        for (const brand of brands) {

          const validImage = (brand.images ?? []).find(
            image =>
              image.url &&
              !image.url.includes('example.com')
          );

          result.push({

            id: product.id,
            name: product.name,
            category: category?.name ?? '',
            subCategory: subCategory.name,
            brandName: brand.name,
            price: brand.price,
            imageUrl: validImage?.url,
            sizes: brand.sizes ?? []

          });

        }

      } else {

        result.push({

          id: product.id,
          name: product.name,
          category: category?.name ?? '',
          subCategory: subCategory.name,
          brandName: 'No brand listed',
          sizes: []

        });

      }

    }

    return result;

  }

  // LOAD PRODUCTS FROM CATEGORY RESPONSE
  loadProducts(): void {

    const productList: StoreProduct[] = [];

    for (const category of this.categories) {

      for (const subCategory of category.subCategories ?? []) {

        for (const product of subCategory.products ?? []) {

          const brands = product.brands ?? [];

          if (brands.length > 0) {

            for (const brand of brands) {

              const validImage = (brand.images ?? []).find(
                image =>
                  image.url &&
                  !image.url.includes('example.com')
              );

              productList.push({

                id: product.id,
                name: product.name,
                category: category.name,
                subCategory: subCategory.name,
                brandName: brand.name,
                price: brand.price,
                imageUrl: validImage?.url,
                sizes: brand.sizes ?? []

              });

            }

          } else {

            productList.push({

              id: product.id,
              name: product.name,
              category: category.name,
              subCategory: subCategory.name,
              brandName: 'No brand listed',
              sizes: []

            });

          }

        }

      }

    }

    this.products = productList;
    this.selectedCategory = 'All';
    this.displayedProducts = [...this.products];

    this.cdr.markForCheck();

  }

  // SEARCH INPUT
  onSearch(event: Event): void {

    const input = event.target as HTMLInputElement;

    this.searchTerm = input.value;

    this.searchSubject.next(this.searchTerm.trim());

  }

  // CATEGORY FILTER
  selectCategory(category: string): void {

    this.selectedCategory = category;

    this.applyFilters();

  }

  // APPLY SEARCH AND CATEGORY FILTERS
  applyFilters(): void {

    let sourceProducts = this.searchTerm.trim()
      ? this.searchResults
      : this.products;

    if (this.selectedCategory !== 'All') {

      sourceProducts = sourceProducts.filter(product =>
        product.category?.toLowerCase() ===
        this.selectedCategory.toLowerCase()
      );

    }

    this.displayedProducts = [...sourceProducts];

  }

  // NAVIGATE TO PRODUCT DETAILS PAGE
  viewProduct(product: StoreProduct): void {

    this.router.navigate(['/products', product.id], {
      state: { product }
    });

  }

  // LOGOUT
 logout(): void {

  this.authService.logout();

  this.cartCount = 0;

  this.router.navigate(['/']);

}

}
