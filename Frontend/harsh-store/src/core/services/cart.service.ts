
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable, map, tap, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private apiUrl = 'http://localhost:8080/api/v1/cart';

  constructor(private http: HttpClient) {}

  // GET LOGGED-IN CUSTOMER ID FROM JWT
  private getCustomerId(): string | null {
    const token = localStorage.getItem('token');

    if (!token) {
      return null;
    }

    try {
      const payload = token.split('.')[1];
      const base64 = payload
        .replace(/-/g, '+')
        .replace(/_/g, '/');

      const decoded = JSON.parse(atob(base64));

      return decoded.sub ?? null;

    } catch (error) {
      console.error('Unable to decode JWT:', error);
      return null;
    }
  }

  // CREATE CUSTOMER-SPECIFIC STORAGE KEY
  private getCartStorageKey(): string | null {
    const customerId = this.getCustomerId();

    return customerId ? `cartId_${customerId}` : null;
  }

  // GET CURRENT CUSTOMER CART ID
  getCartId(): string | null {
    const key = this.getCartStorageKey();

    return key ? localStorage.getItem(key) : null;
  }

  // SAVE CURRENT CUSTOMER CART ID
  private saveCartId(cartId: string): void {
    const key = this.getCartStorageKey();

    if (key) {
      localStorage.setItem(key, cartId);
    }
  }

  // ADD PRODUCT TO CART
  addToCart(
    productId: number,
    brandId: number,
    quantity: number,
    price: number
  ): Observable<string> {

    const body = {
      productId,
      brandId,
      quantity,
      price
    };

    const cartId = this.getCartId();

    let headers = new HttpHeaders();

    if (cartId) {
      headers = headers.set('X-CART-ID', cartId);
    }

    return this.http.post(
      `${this.apiUrl}/add`,
      body,
      {
        headers,
        responseType: 'text',
        observe: 'response'
      }
    ).pipe(

      tap((response: HttpResponse<string>) => {

        const newCartId = response.headers.get('X-CART-ID');

        if (newCartId) {
          this.saveCartId(newCartId);
        }

      }),

      map(response => response.body ?? '')

    );
  }

  // GET CURRENT CUSTOMER CART
  getCart(): Observable<any> {

    const cartId = this.getCartId();

    if (!cartId) {
      return throwError(() =>
        new Error('Cart is empty. Add a product first.')
      );
    }

    return this.http.get(`${this.apiUrl}/${cartId}`);
  }

  // CLEAR CURRENT CUSTOMER CART ID
  clearCartId(): void {
    const key = this.getCartStorageKey();

    if (key) {
      localStorage.removeItem(key);
    }
  }

  // REMOVE PRODUCT FROM CART
removeItem(itemId: number): Observable<void> {

  const cartId = this.getCartId();

  if (!cartId) {
    return throwError(() => new Error('Cart ID not found'));
  }

  return this.http.delete<void>(
    `${this.apiUrl}/${cartId}/items/${itemId}`
  );

}
}
