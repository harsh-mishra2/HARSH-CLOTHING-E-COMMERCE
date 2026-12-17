
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse } from '../../app/models/api-response.model';
import { Category } from '../../app/models/category.model';




@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = 'http://localhost:8080/api/v1/product';

  constructor(private http: HttpClient) {}

  getCategories(): Observable<ApiResponse<Category[]>> {

    return this.http.get<ApiResponse<Category[]>>(
      `${this.apiUrl}/list/categories`
    );

  }
}
