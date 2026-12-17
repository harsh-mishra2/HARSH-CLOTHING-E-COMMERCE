
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { OrderRequest, OrderService } from '../../core/services/order.service';
import { CartService } from '../../core/services/cart.service';
import { PaymentService } from '../../core/services/payment.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout implements OnInit {

  cart: any = null;

  isLoading = true;
  isPlacingOrder = false;

  errorMessage = '';

  customer: OrderRequest = {
    customerName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: ''
  };

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private paymentService: PaymentService,
    private router: Router,
   private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadCart();
  }

  // LOAD CART
 loadCart(): void {

  this.isLoading = true;
  this.errorMessage = '';
  this.cart = null;

  this.cartService.getCart().subscribe({

    next: (response: any) => {

      this.cart = response?.data ?? response;

      this.isLoading = false;

      if (!this.cart?.items?.length) {
        this.errorMessage = 'Your cart is empty.';
      }

      console.log('Cart loaded:', this.cart);
      console.log('Loading:', this.isLoading);
      console.log('Items:', this.cart?.items?.length);

      // Force Angular to update the view
      this.cdr.detectChanges();

    },

    error: (error) => {

      console.error('Checkout Cart Error:', error);

      this.isLoading = false;
      this.cart = null;

      this.errorMessage =
        error?.error?.message ||
        'Unable to load your cart.';

      this.cdr.detectChanges();

    }

  });

}

  // CALCULATE TOTAL
  get totalAmount(): number {

    if (!this.cart?.items?.length) {
      return 0;
    }

    return this.cart.items.reduce(
      (total: number, item: any) => {

        const price = Number(item.price) || 0;
        const quantity = Number(item.quantity) || 0;

        return total + (price * quantity);

      },
      0
    );

  }

  // PLACE ORDER AND START STRIPE PAYMENT
  placeOrder(): void {

    if (this.isPlacingOrder || this.isLoading) {
      return;
    }

    if (!this.cart?.items?.length) {
      this.errorMessage = 'Your cart is empty.';
      return;
    }

    const cartUuid =
      this.cart.cartUuid ||
      this.cart.uuid ||
      localStorage.getItem('cartId');

    if (!cartUuid) {
      this.errorMessage =
        'Cart ID not found. Please add products again.';
      return;
    }

    this.isPlacingOrder = true;
this.errorMessage = '';

// DEBUG CUSTOMER DETAILS
console.log('CUSTOMER DETAILS:', this.customer);
console.log('CUSTOMER EMAIL:', this.customer.email);
console.log('CUSTOMER PHONE:', this.customer.phone);
console.log('CART UUID:', cartUuid);

// STEP 1: CREATE ORDER
this.orderService.placeOrder(
  cartUuid,
  this.customer
).subscribe({

      next: (order: any) => {

        console.log('Order Created:', order);

        if (!order?.id || order.totalAmount == null) {

          this.isPlacingOrder = false;
          this.errorMessage = 'Invalid order response received.';

          return;
        }

        // STEP 2: CREATE STRIPE PAYMENT SESSION
        this.paymentService.createPayment({

          orderId: order.id,
          amount: Number(order.totalAmount),
          currency: 'inr'

        }).subscribe({

          next: (payment) => {

            console.log('Stripe Payment Session:', payment);

            if (!payment?.checkoutUrl) {

              this.isPlacingOrder = false;
              this.errorMessage =
                'Stripe checkout URL not received.';

              return;
            }

            // STEP 3: REDIRECT TO STRIPE
            window.location.href = payment.checkoutUrl;

          },

          error: (error) => {

            console.error('Payment Error:', error);

            this.isPlacingOrder = false;

            this.errorMessage =
              error?.error?.message ||
              'Unable to initialize Stripe payment.';

          }

        });

      },

      error: (error) => {

        console.error('Order Error:', error);

        this.isPlacingOrder = false;

        this.errorMessage =
          error?.error?.message ||
          'Unable to create your order.';

      }

    });

  }

  // BACK TO CART
  goBack(): void {
    this.router.navigate(['/cart']);
  }

}
