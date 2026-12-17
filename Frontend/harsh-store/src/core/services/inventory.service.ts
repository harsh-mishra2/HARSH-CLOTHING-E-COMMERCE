
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface InventoryResponse {
  id: number;
  productId: number;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class InventoryService {

  private apiUrl = 'http://localhost:8080/api/v1/inventory';

  constructor(private http: HttpClient) {}

  // GET ALL INVENTORY
  getAllInventory(): Observable<InventoryResponse[]> {
    return this.http.get<InventoryResponse[]>(
      `${this.apiUrl}/all`
    );
  }

  // UPDATE STOCK QUANTITY
  updateQuantity(
    productId: number,
    quantity: number
  ): Observable<InventoryResponse> {
    return this.http.put<InventoryResponse>(
      `${this.apiUrl}/${productId}`,
      null,
      {
        params: { quantity: quantity.toString() }
      }
    );
  }
}
