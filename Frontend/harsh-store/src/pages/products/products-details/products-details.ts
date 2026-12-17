
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import { FormsModule } from '@angular/forms';

import { Product } from '../../../app/models/product.model';
import { ProductService } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-products-details',
  standalone: true,
  imports: [FormsModule],
  styleUrl: './products-details.css',
  templateUrl: './products-details.html',
})
export class ProductsDetails implements OnInit {

  product: Product | null = null;

  isLoading = true;
  isAddingToCart = false;

  errorMessage = '';
  cartMessage = '';

  selectedBrandId: number | null = null;
  selectedQuantity = 1;

  selectedSize: string | null = null;

  // MAIN IMAGE SELECTION
  selectedImage: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!id || isNaN(id)) {
      this.errorMessage = 'Invalid product ID';
      this.isLoading = false;
      return;
    }

    this.productService.getProductById(id).subscribe({

      next: (response) => {

        this.product = response.data;

        if (this.product?.brands.length) {

          this.selectedBrandId = this.product.brands[0].id;

          this.selectedImage =
            this.product.brands[0].images?.[0]?.url ?? null;

        }

        this.isLoading = false;
        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error('Product Details API Error:', error);

        this.errorMessage = 'Unable to load product details.';

        this.isLoading = false;

        this.cdr.detectChanges();

      }

    });

  }

  // GET SELECTED BRAND
  get selectedBrand() {

    return this.product?.brands.find(
      brand => brand.id === this.selectedBrandId
    );

  }

  // SELECT MAIN IMAGE
  selectImage(imageUrl: string): void {

    this.selectedImage = imageUrl;

  }

  // SELECT SIZE
  selectSize(size: string): void {

    this.selectedSize = size;
    this.cartMessage = '';

  }

  // ADD TO CART
  addToCart(): void {

    const token = localStorage.getItem('token');

    if (!token) {

      this.router.navigate(['/login'], {
        queryParams: {
          returnUrl: this.router.url
        }
      });

      return;

    }

    if (!this.product || !this.selectedBrand) {

      this.cartMessage = 'Please select a brand.';

      return;

    }

    if (!this.selectedSize) {

      this.cartMessage = 'Please select a size.';

      return;

    }

    if (
      this.selectedQuantity < 1 ||
      !Number.isInteger(this.selectedQuantity)
    ) {

      this.cartMessage = 'Please enter a valid quantity.';

      return;

    }

    this.isAddingToCart = true;
    this.cartMessage = '';

    this.cartService.addToCart(
      this.product.id,
      this.selectedBrand.id,
      this.selectedQuantity,
      this.selectedBrand.price
    ).subscribe({

      next: (response) => {

        console.log('Cart Response:', response);

        this.isAddingToCart = false;

        this.cartMessage = 'Product added successfully!';

        this.cdr.detectChanges();

        this.router.navigate(['/cart']);

      },

      error: (error) => {

        console.error('Add to Cart Error:', error);

        this.cartMessage = error.status === 401
          ? 'Session expired. Please login again.'
          : 'Unable to add product to cart.';

        this.isAddingToCart = false;

        this.cdr.detectChanges();

      }

    });

  }

  // BACK TO HOME
  goBack(): void {

    this.router.navigate(['/']);

  }

}
