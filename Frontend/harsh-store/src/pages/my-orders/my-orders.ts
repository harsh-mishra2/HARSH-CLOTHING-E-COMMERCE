
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-my-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-orders.html',
  styleUrl: './my-orders.css'
})
export class MyOrders implements OnInit {

  orders: any[] = [];
  loading = true;
  errorMessage = '';

  private apiUrl = 'http://localhost:8080/api/v1/order/my-orders';

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {

    this.loading = true;
    this.errorMessage = '';

    this.http.get<any[]>(this.apiUrl)
      .pipe(
        finalize(() => {
          this.loading = false;
          this.cdr.detectChanges();

          console.log('LOADING:', this.loading);
          console.log('ORDERS:', this.orders);
        })
      )
      .subscribe({

        next: (response) => {
          this.orders = response;
          this.cdr.detectChanges();

          console.log('MY ORDERS RESPONSE:', response);
        },

        error: (error) => {
          console.error('MY ORDERS ERROR:', error);

          this.errorMessage = 'Unable to load your orders.';
          this.cdr.detectChanges();
        }

      });
  }
}
