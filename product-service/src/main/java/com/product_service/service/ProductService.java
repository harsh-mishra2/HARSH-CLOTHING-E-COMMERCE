
package com.product_service.service;

import com.product_service.dto.ProductDto;

import java.util.List;

public interface ProductService {

    // Existing methods
    List<ProductDto> searchProducts(String keyword);

    ProductDto getProductById(int productId);

    // Admin product management
    ProductDto addProduct(ProductDto productDto);

    ProductDto updateProduct(int productId, ProductDto productDto);

    void deleteProduct(int productId);
}
