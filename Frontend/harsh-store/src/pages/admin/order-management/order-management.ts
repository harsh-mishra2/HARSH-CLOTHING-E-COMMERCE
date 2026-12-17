
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { OrderService, OrderResponse } from '../../../core/services/order.service';

import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-order-management',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './order-management.html',
  styleUrl: './order-management.css'
})
export class OrderManagement implements OnInit {

  orders: OrderResponse[] = [];

  isLoading = false;
  errorMessage = '';

  updatingOrderId: number | null = null;

 orderStatuses = [
  'PENDING',
  'PAYMENT_PENDING',
  'PAID',
  'CONFIRMED',
  'SHIPPED',
  'DELIVERED',
  'CANCELLED'
];

  constructor(
    private orderService: OrderService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {

    this.isLoading = true;
    this.errorMessage = '';

    this.orderService.getAllOrders()
      .pipe(
        finalize(() => {
          this.isLoading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({

        next: (response) => {

          console.log('All Orders API:', response);

          this.orders = response ?? [];

        },

        error: (error) => {

          console.error('Orders API Error:', error);

          this.errorMessage = 'Unable to load orders.';

        }

      });

  }

  updateStatus(order: OrderResponse, event: Event): void {

    const selectElement = event.target as HTMLSelectElement;
    const newStatus = selectElement.value;

    if (!newStatus || newStatus === order.status) {
      return;
    }

    const previousStatus = order.status;

    this.updatingOrderId = order.id;

    this.orderService.updateOrderStatus(order.id, newStatus)
      .pipe(
        finalize(() => {
          this.updatingOrderId = null;
          this.cdr.detectChanges();
        })
      )
      .subscribe({

        next: () => {

          order.status = newStatus;

          alert('Order status updated successfully.');

        },

        error: (error) => {

          console.error('Update Order Status Error:', error);

          order.status = previousStatus;

          selectElement.value = previousStatus;

          alert('Unable to update order status.');

        }

      });

  }

  getTotalOrders(): number {
    return this.orders.length;
  }

 getTotalRevenue(): number {

  return this.orders
    .filter(order =>
      !['PENDING', 'PAYMENT_PENDING', 'CANCELLED'].includes(order.status)
    )
    .reduce(
      (total, order) => total + Number(order.totalAmount || 0),
      0
    );

}

  getPendingOrders(): number {

    return this.orders.filter(
      order => order.status === 'PAYMENT_PENDING'
    ).length;

  }

  

  getConfirmedOrders(): number {

    return this.orders.filter(
      order => order.status === 'CONFIRMED'
    ).length;

  }

 getStatusClass(status: string): string {

  switch (status) {

    case 'PENDING':
    case 'PAYMENT_PENDING':
      return 'pending';

    case 'PAID':
    case 'CONFIRMED':
      return 'confirmed';

    case 'SHIPPED':
      return 'shipped';

    case 'DELIVERED':
      return 'delivered';

    case 'CANCELLED':
      return 'cancelled';

    default:
      return 'unknown';

  }

}

}
