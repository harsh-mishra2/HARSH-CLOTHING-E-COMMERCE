
package com.product_service.service;

import com.product_service.dto.ProductDto;
import com.product_service.entity.Brand;
import com.product_service.entity.Product;
import com.product_service.entity.Size;
import com.product_service.entity.SubCategory;
import com.product_service.mapper.ProductMapper;
import com.product_service.repository.BrandRepository;
import com.product_service.repository.ProductRepository;
import com.product_service.repository.SizeCategory;
import com.product_service.repository.SubCategoryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

@Service
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final SubCategoryRepository subCategoryRepository;
    private final BrandRepository brandRepository;
    private final SizeCategory sizeCategory;

    public ProductServiceImpl(
            ProductRepository productRepository,
            SubCategoryRepository subCategoryRepository,
            BrandRepository brandRepository,
            SizeCategory sizeCategory) {

        this.productRepository = productRepository;
        this.subCategoryRepository = subCategoryRepository;
        this.brandRepository = brandRepository;
        this.sizeCategory = sizeCategory;
    }

    @Override
    public List<ProductDto> searchProducts(String keyword) {

        List<Product> products = productRepository.searchProducts(keyword);
        List<ProductDto> productDtos = new ArrayList<>();

        for (Product product : products) {
            productDtos.add(ProductMapper.convertProductToDto(product));
        }

        return productDtos;
    }

    @Override
    public ProductDto getProductById(int productId) {

        Product product = productRepository.findById(productId)
                .orElse(null);

        if (product == null) {
            return null;
        }

        return ProductMapper.convertProductToDto(product);
    }

    @Override
    @Transactional
    public ProductDto addProduct(ProductDto productDto) {

        if (productDto.getName() == null ||
                productDto.getName().isBlank()) {
            throw new IllegalArgumentException("Product name is required");
        }

        if (productDto.getSubCategory() == null ||
                productDto.getSubCategory().getId() == null) {
            throw new IllegalArgumentException("Subcategory ID is required");
        }

        SubCategory subCategory = subCategoryRepository
                .findById(productDto.getSubCategory().getId())
                .orElseThrow(() ->
                        new IllegalArgumentException("Subcategory not found"));

        Product product = new Product();
        product.setName(productDto.getName());
        product.setSubCategory(subCategory);

        Product savedProduct = productRepository.save(product);

        Set<Brand> savedBrands = new LinkedHashSet<>();

        if (productDto.getBrands() != null) {

            for (Brand brandDto : productDto.getBrands()) {

                if (brandDto.getName() == null ||
                        brandDto.getName().isBlank()) {
                    throw new IllegalArgumentException("Brand name is required");
                }

                if (brandDto.getPrice() == null ||
                        brandDto.getPrice().signum() < 0) {
                    throw new IllegalArgumentException(
                            "Valid brand price is required");
                }

                Brand brand = new Brand();
                brand.setName(brandDto.getName());
                brand.setPrice(brandDto.getPrice());
                brand.setProduct(savedProduct);

                Brand savedBrand = brandRepository.save(brand);

                // Save sizes and quantities
                if (brandDto.getSizes() != null) {

                    for (Size sizeDto : brandDto.getSizes()) {

                        if (sizeDto.getSize() == null ||
                                sizeDto.getSize().isBlank()) {
                            throw new IllegalArgumentException(
                                    "Size is required");
                        }

                        if (sizeDto.getQuantity() == null ||
                                !sizeDto.getQuantity().matches("\\d+")) {
                            throw new IllegalArgumentException(
                                    "Valid quantity is required");
                        }

                        Size size = new Size();
                        size.setSize(sizeDto.getSize());
                        size.setQuantity(sizeDto.getQuantity());
                        size.setBrand(savedBrand);

                        Size savedSize = sizeCategory.save(size);

// Maintain the Brand's in-memory relationship
                        savedBrand.getSizes().add(savedSize);
                    }
                }

                savedBrands.add(savedBrand);
            }
        }

        savedProduct.setBrands(savedBrands);

        return ProductMapper.convertProductToDto(savedProduct);
    }

    @Override
    @Transactional
    public ProductDto updateProduct(int productId, ProductDto productDto) {

        Product product = productRepository.findById(productId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Product not found"));

        if (productDto.getName() != null) {
            product.setName(productDto.getName());
        }

        if (productDto.getSubCategory() != null &&
                productDto.getSubCategory().getId() != null) {

            SubCategory subCategory = subCategoryRepository
                    .findById(productDto.getSubCategory().getId())
                    .orElseThrow(() ->
                            new IllegalArgumentException("Subcategory not found"));

            product.setSubCategory(subCategory);
        }

        Product updatedProduct = productRepository.save(product);

        return ProductMapper.convertProductToDto(updatedProduct);
    }

    @Override
    public void deleteProduct(int productId) {

        Product product = productRepository.findById(productId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Product not found"));

        productRepository.delete(product);
    }
}
