
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ApiResponse } from '../../app/models/api-response.model';
import { Category } from '../../app/models/category.model';
import { Product, SearchProduct } from '../../app/models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = 'http://localhost:8080/api/v1/product';

  constructor(private http: HttpClient) {}

  // GET ALL CATEGORIES
  getCategories(): Observable<ApiResponse<Category[]>> {
    return this.http.get<ApiResponse<Category[]>>(
      `${this.apiUrl}/list/categories`
    );
  }

  // SEARCH PRODUCTS
  searchProducts(keyword: string): Observable<ApiResponse<SearchProduct[]>> {
    return this.http.get<ApiResponse<SearchProduct[]>>(
      `${this.apiUrl}/list/search?keyword=${encodeURIComponent(keyword)}`
    );
  }

  // GET PRODUCT BY ID
  getProductById(id: number): Observable<ApiResponse<Product>> {
    return this.http.get<ApiResponse<Product>>(
      `${this.apiUrl}/${id}`
    );
  }

  // ADD PRODUCT
  addProduct(product: Product): Observable<ApiResponse<Product>> {
    return this.http.post<ApiResponse<Product>>(
      `${this.apiUrl}/add`,
      product
    );
  }

  // UPDATE PRODUCT
  updateProduct(
    id: number,
    product: Product
  ): Observable<ApiResponse<Product>> {
    return this.http.put<ApiResponse<Product>>(
      `${this.apiUrl}/update/${id}`,
      product
    );
  }

  // DELETE PRODUCT
  deleteProduct(id: number): Observable<ApiResponse<string>> {
    return this.http.delete<ApiResponse<string>>(
      `${this.apiUrl}/delete/${id}`
    );
  }

  // UPLOAD PRODUCT IMAGES TO S3
uploadProductImages(brandId: number, files: File[]): Observable<string> {
  const formData = new FormData();

  files.forEach(file => {
    formData.append('file', file);
  });

  formData.append('brandId', brandId.toString());

  return this.http.post(
    `${this.apiUrl}/upload`,
    formData,
    { responseType: 'text' }
  );
}

replaceProductImage(
  brandId: number,
  imageId: number,
  file: File
): Observable<string> {

  const formData = new FormData();
  formData.append('file', file);

  return this.http.put(
    `${this.apiUrl}/image/replace/${brandId}/${imageId}`,
    formData,
    { responseType: 'text' }
  );
}
}
