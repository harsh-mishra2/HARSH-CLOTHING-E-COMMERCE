
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface OrderRequest {
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export interface OrderResponse {
  id: number;
  orderNumber: string;
  cartUuid: string;
  customerName?: string;
  email?: string;
  phone?: string;
  totalAmount: number;
  orderDate: string;
  status: string;
  items: any[];
}

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private apiUrl = 'http://localhost:8080/api/v1/order';

  constructor(private http: HttpClient) {}

  // PLACE ORDER
  placeOrder(
    cartUuid: string,
    request: OrderRequest
  ): Observable<OrderResponse> {

    return this.http.post<OrderResponse>(
      `${this.apiUrl}/place/${cartUuid}`,
      request
    );
  }

  // ADMIN: GET ALL ORDERS
  getAllOrders(): Observable<OrderResponse[]> {

    return this.http.get<OrderResponse[]>(
      `${this.apiUrl}/all`
    );

  }

  // ADMIN: UPDATE ORDER STATUS
  updateOrderStatus(
    orderId: number,
    status: string
  ): Observable<void> {

    return this.http.put<void>(
      `${this.apiUrl}/${orderId}/status`,
      null,
      {
        params: { status }
      }
    );

  }

}
