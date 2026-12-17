
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-payment-success',
  standalone: true,
  imports: [],
  templateUrl: './payment-success.html',
  styleUrl: './payment-success.css'
})
export class PaymentSuccess implements OnInit {

  paymentStatus = 'Verifying payment...';
  loading = true;

  private apiUrl = 'http://localhost:8085/api/v1/payment/verify';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private http: HttpClient
  ) {}

  ngOnInit(): void {

    const sessionId =
      this.route.snapshot.queryParamMap.get('session_id');

    if (!sessionId) {
      this.paymentStatus = 'Payment session ID not found';
      this.loading = false;
      return;
    }

    this.verifyPayment(sessionId);
  }

  verifyPayment(sessionId: string): void {

    this.http.get(this.apiUrl, {
      params: { sessionId: sessionId },
      responseType: 'text'
    }).subscribe({

      next: (response) => {
        console.log('PAYMENT VERIFICATION:', response);

        this.paymentStatus = response;
        this.loading = false;
      },

      error: (error) => {
        console.error('PAYMENT VERIFICATION ERROR:', error);

        this.paymentStatus = 'Payment verification failed. Please contact support.';
        this.loading = false;
      }

    });
  }

  continueShopping(): void {
    this.router.navigate(['/']);
  }

 viewOrders(): void {
  this.router.navigate(['/my-orders']);
}
}
