
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart implements OnInit {

  cart: any = null;
  isLoading = true;
  errorMessage = '';

  constructor(
    private cartService: CartService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.isLoading = true;

    this.cartService.getCart().subscribe({
      next: (response) => {
        this.cart = response.data ?? response;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Cart Error:', error);
        this.errorMessage = 'Unable to load your cart.';
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  get totalAmount(): number {
    return (this.cart?.items ?? []).reduce(
      (total: number, item: any) =>
        total + Number(item.price) * Number(item.quantity),
      0
    );
  }

  goToCheckout(): void {
    this.router.navigate(['/checkout']);
  }

  continueShopping(): void {
    this.router.navigate(['/']);
  }


  // REMOVE PRODUCT
removeItem(item: any): void {

  if (!confirm('Are you sure you want to remove this product?')) {
    return;
  }

  this.cartService.removeItem(item.id).subscribe({

    next: () => {

      // Reload cart after successful deletion
      this.loadCart();

    },

    error: (error) => {

      console.error('Remove Cart Item Error:', error);

      this.errorMessage = 'Unable to remove product from cart.';

      this.cdr.detectChanges();

    }

  });

}
}
