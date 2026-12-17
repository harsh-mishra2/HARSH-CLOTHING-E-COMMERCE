
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PaymentRequest {
  orderId: number;
  amount: number;
  currency: string;
}

export interface PaymentResponse {
  paymentId: string;
  checkoutUrl: string;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  private apiUrl = 'http://localhost:8085/api/v1/payment';

  constructor(private http: HttpClient) {}

  createPayment(request: PaymentRequest): Observable<PaymentResponse> {
    return this.http.post<PaymentResponse>(
      this.apiUrl,
      request
    );
  }
}
