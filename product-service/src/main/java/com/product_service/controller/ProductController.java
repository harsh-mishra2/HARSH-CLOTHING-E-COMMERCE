
package com.product_service.controller;

import com.product_service.dto.ApiResponse;
import com.product_service.dto.CategoryDto;
import com.product_service.dto.ProductDto;
import com.product_service.service.CategoryService;
import com.product_service.service.ProductService;
import com.product_service.service.S3Service;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/v1/product")
public class ProductController {

    private final CategoryService categoryService;
    private final ProductService productService;
    private final S3Service s3Service;

    public ProductController(
            CategoryService categoryService,
            ProductService productService,
            S3Service s3Service) {

        this.categoryService = categoryService;
        this.productService = productService;
        this.s3Service = s3Service;
    }

    @GetMapping("/list/categories")
    public ResponseEntity<ApiResponse<List<CategoryDto>>> getCategories() {

        List<CategoryDto> categoriesDto = categoryService.findAll();

        ApiResponse<List<CategoryDto>> response = new ApiResponse<>();

        response.setMessage("All categories data fetched");
        response.setStatus(200);
        response.setData(categoriesDto);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/list/search")
    public ResponseEntity<ApiResponse<List<ProductDto>>> searchProducts(
            @RequestParam String keyword) {

        List<ProductDto> productDtos =
                productService.searchProducts(keyword);

        ApiResponse<List<ProductDto>> response = new ApiResponse<>();

        response.setMessage("Products fetched successfully");
        response.setStatus(200);
        response.setData(productDtos);

        return ResponseEntity.ok(response);
    }

    @PostMapping("/upload")
    public ResponseEntity<String> upload(
            @RequestParam("file") MultipartFile[] files,
            @RequestParam("brandId") int brandId) {

        List<String> imageUrls = new ArrayList<>();

        try {
            for (MultipartFile file : files) {
                String url = s3Service.uploadFile(file, brandId);
                imageUrls.add(url);
            }

            return ResponseEntity.ok(imageUrls.toString());

        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body(e.getMessage());
        }
    }

    // ADD PRODUCT
    @PostMapping("/add")
    public ResponseEntity<ApiResponse<ProductDto>> addProduct(
            @RequestBody ProductDto productDto) {

        ProductDto savedProduct =
                productService.addProduct(productDto);

        ApiResponse<ProductDto> response = new ApiResponse<>();

        response.setMessage("Product added successfully");
        response.setStatus(201);
        response.setData(savedProduct);

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    // UPDATE PRODUCT
    @PutMapping("/update/{productId}")
    public ResponseEntity<ApiResponse<ProductDto>> updateProduct(
            @PathVariable int productId,
            @RequestBody ProductDto productDto) {

        ProductDto updatedProduct =
                productService.updateProduct(productId, productDto);

        ApiResponse<ProductDto> response = new ApiResponse<>();

        response.setMessage("Product updated successfully");
        response.setStatus(200);
        response.setData(updatedProduct);

        return ResponseEntity.ok(response);
    }

    // DELETE PRODUCT
    @DeleteMapping("/delete/{productId}")
    public ResponseEntity<ApiResponse<String>> deleteProduct(
            @PathVariable int productId) {

        productService.deleteProduct(productId);

        ApiResponse<String> response = new ApiResponse<>();

        response.setMessage("Product deleted successfully");
        response.setStatus(200);
        response.setData("Deleted product ID: " + productId);

        return ResponseEntity.ok(response);
    }

    // GET PRODUCT DETAILS
    @GetMapping("/{productId}")
    public ResponseEntity<ApiResponse<ProductDto>> getProductById(
            @PathVariable int productId) {

        ProductDto productDto =
                productService.getProductById(productId);

        ApiResponse<ProductDto> response = new ApiResponse<>();

        if (productDto != null) {
            response.setMessage("Product details fetched successfully");
            response.setStatus(200);
            response.setData(productDto);

            return ResponseEntity.ok(response);
        }

        response.setMessage("Product not found");
        response.setStatus(404);
        response.setData(null);

        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(response);
    }

    @DeleteMapping("/image/delete/{brandId}/{imageId}")
    public ResponseEntity<ApiResponse<String>> deleteImage(
            @PathVariable int brandId,
            @PathVariable int imageId) {

        s3Service.deleteImage(imageId, brandId);

        ApiResponse<String> response = new ApiResponse<>();
        response.setMessage("Image deleted successfully");
        response.setStatus(200);
        response.setData("Image removed from S3 and database");

        return ResponseEntity.ok(response);
    }

    @PutMapping("/image/replace/{brandId}/{imageId}")
    public ResponseEntity<ApiResponse<String>> replaceImage(
            @PathVariable int brandId,
            @PathVariable int imageId,
            @RequestParam("file") MultipartFile file) throws IOException {

        String imageUrl = s3Service.replaceImage(
                file, brandId, imageId);

        ApiResponse<String> response = new ApiResponse<>();
        response.setMessage("Image replaced successfully");
        response.setStatus(200);
        response.setData(imageUrl);

        return ResponseEntity.ok(response);
    }
}
