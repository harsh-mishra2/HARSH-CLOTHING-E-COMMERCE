
import { CommonModule } from '@angular/common';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { ProductService } from '../../../core/services/product.service';
import { Product, SearchProduct } from '../../../app/models/product.model';
import { Category, SubCategory } from '../../../app/models/category.model';

@Component({
  selector: 'app-product-management',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './product-management.html',
  styleUrl: './product-management.css'
})
export class ProductManagement implements OnInit {

  products: SearchProduct[] = [];
  categories: Category[] = [];
  subCategories: SubCategory[] = [];

  loading = false;
  errorMessage = '';
  searchTerm = '';

  showAddForm = false;
  showEditForm = false;
  showAddBrandForm = false;

  editingProductId: number | null = null;
  addingBrandProductId: number | null = null;

  selectedImages: File[] = [];
  selectedImageNames: string[] = [];

  newProduct = {
    name: '',
    subCategoryId: 0,
    brandName: '',
    price: 0,
    sizeS: '10',
    sizeM: '10',
    sizeL: '10'
  };

  editProduct = {
    name: '',
    subCategoryId: 0
  };

  newBrand = {
    name: '',
    price: 0,
    sizeS: '10',
    sizeM: '10',
    sizeL: '10'
  };

  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadProducts();
    this.loadCategories();
  }

  // ---------------- LOAD PRODUCTS ----------------

  loadProducts(): void {
    this.loading = true;
    this.errorMessage = '';

    this.productService.searchProducts(this.searchTerm).subscribe({
      next: (response: any) => {
        this.products = response.data || [];
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Loading products failed:', error);
        this.errorMessage = 'Unable to load products.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  // ---------------- SEARCH PRODUCTS ----------------

  searchProducts(): void {
    this.loadProducts();
  }

  // ---------------- LOAD CATEGORIES ----------------

  loadCategories(): void {
    this.productService.getCategories().subscribe({
      next: (response: any) => {
        this.categories = response.data || [];

        this.subCategories = this.categories.flatMap(
          category => category.subCategories || []
        );

        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Loading categories failed:', error);
      }
    });
  }

  // ---------------- ADD PRODUCT ----------------

  openAddForm(): void {
    this.resetNewProduct();
    this.showAddForm = true;
  }

  closeAddForm(): void {
    this.showAddForm = false;
    this.resetNewProduct();
  }

  resetNewProduct(): void {
    this.newProduct = {
      name: '',
      subCategoryId: 0,
      brandName: '',
      price: 0,
      sizeS: '10',
      sizeM: '10',
      sizeL: '10'
    };

    this.selectedImages = [];
    this.selectedImageNames = [];
  }

  onImagesSelected(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (!input.files || input.files.length === 0) {
      return;
    }

    this.selectedImages = Array.from(input.files);
    this.selectedImageNames = this.selectedImages.map(file => file.name);
  }

  addProduct(): void {
    if (!this.newProduct.name.trim()) {
      alert('Please enter product name.');
      return;
    }

    if (!this.newProduct.subCategoryId) {
      alert('Please select a subcategory.');
      return;
    }

    if (!this.newProduct.brandName.trim()) {
      alert('Please enter brand name.');
      return;
    }

    if (this.newProduct.price <= 0) {
      alert('Please enter a valid price.');
      return;
    }

 const product: Product = {
  id: 0,
  name: this.newProduct.name.trim(),

  brands: [
    {
      id: 0,
      name: this.newProduct.brandName.trim(),
      price: Number(this.newProduct.price),
      images: [],

      sizes: [
        {
          id: 0,
          size: 'S',
          quantity: String(this.newProduct.sizeS)
        },
        {
          id: 0,
          size: 'M',
          quantity: String(this.newProduct.sizeM)
        },
        {
          id: 0,
          size: 'L',
          quantity: String(this.newProduct.sizeL)
        }
      ]
    }
  ]
};

    this.productService.addProduct(product).subscribe({
      next: (response: any) => {
        const savedProduct = response.data || response;
        const savedBrandId = savedProduct?.brands?.[0]?.id;

        if (this.selectedImages.length > 0 && savedBrandId) {
          this.productService.uploadProductImages(
            savedBrandId,
            this.selectedImages
          ).subscribe({
            next: () => {
              alert('Product and images added successfully.');
              this.closeAddForm();
              this.loadProducts();
            },
            error: (error) => {
              console.error('Image upload failed:', error);
              alert('Product added, but image upload failed.');
              this.closeAddForm();
              this.loadProducts();
            }
          });
        } else {
          alert('Product added successfully.');
          this.closeAddForm();
          this.loadProducts();
        }
      },
      error: (error) => {
        console.error('Adding product failed:', error);
        alert(error.error?.message || 'Unable to add product.');
      }
    });
  }

  // ---------------- EDIT PRODUCT ----------------

  openEditForm(product: SearchProduct): void {
    this.editingProductId = product.id;

    this.editProduct = {
      name: product.name,
      subCategoryId: product.subCategory?.id || 0
    };

    this.showEditForm = true;
  }

  closeEditForm(): void {
    this.showEditForm = false;
    this.editingProductId = null;
  }

  saveProduct(): void {
    if (!this.editingProductId) {
      return;
    }

    if (!this.editProduct.name.trim()) {
      alert('Please enter product name.');
      return;
    }

    if (!this.editProduct.subCategoryId) {
      alert('Please select a subcategory.');
      return;
    }

    const existingProduct = this.products.find(
      product => product.id === this.editingProductId
    );

    if (!existingProduct) {
      alert('Product not found.');
      return;
    }

    const updatedProduct = {
      id: existingProduct.id,
      name: this.editProduct.name.trim(),
      subCategory: {
        id: this.editProduct.subCategoryId
      },
      brands: existingProduct.brands || []
    } as Product;

    this.productService.updateProduct(
      this.editingProductId,
      updatedProduct
    ).subscribe({
      next: () => {
        alert('Product updated successfully.');
        this.closeEditForm();
        this.loadProducts();
      },
      error: (error) => {
        console.error('Updating product failed:', error);
        alert(error.error?.message || 'Unable to update product.');
      }
    });
  }

  // ---------------- ADD BRAND TO EXISTING PRODUCT ----------------

  openAddBrandForm(product: SearchProduct): void {
    this.addingBrandProductId = product.id;

    this.newBrand = {
      name: '',
      price: 0,
      sizeS: '10',
      sizeM: '10',
      sizeL: '10'
    };

    this.showAddBrandForm = true;
  }

  closeAddBrandForm(): void {
    this.showAddBrandForm = false;
    this.addingBrandProductId = null;
  }

  addBrandToProduct(): void {
    if (!this.addingBrandProductId) {
      return;
    }

    if (!this.newBrand.name.trim()) {
      alert('Please enter brand name.');
      return;
    }

    if (this.newBrand.price <= 0) {
      alert('Please enter a valid price.');
      return;
    }

    const existingProduct = this.products.find(
      product => product.id === this.addingBrandProductId
    );

    if (!existingProduct) {
      alert('Product not found. Please reload the page.');
      return;
    }

    const updatedProduct = {
      id: existingProduct.id,
      name: existingProduct.name,
      subCategory: {
        id: existingProduct.subCategory?.id
      },
      brands: [
        ...(existingProduct.brands || []),
        {
          id: 0,
          name: this.newBrand.name.trim(),
          price: this.newBrand.price,
          images: [],
          sizes: [
            { id: 0, size: 'S', quantity: Number(this.newBrand.sizeS) },
            { id: 0, size: 'M', quantity: Number(this.newBrand.sizeM) },
            { id: 0, size: 'L', quantity: Number(this.newBrand.sizeL) }
          ]
        }
      ]
    } as Product;

    this.productService.updateProduct(
      existingProduct.id,
      updatedProduct
    ).subscribe({
      next: () => {
        alert('Brand added to product successfully.');
        this.closeAddBrandForm();
        this.loadProducts();
      },
      error: (error) => {
        console.error('Adding brand failed:', error);
        alert(error.error?.message || 'Unable to add brand.');
      }
    });
  }

  // ---------------- REPLACE PRODUCT IMAGE ----------------

  onReplaceImageSelected(
    event: Event,
    brandId: number,
    imageId: number
  ): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    this.productService.replaceProductImage(
      brandId,
      imageId,
      file
    ).subscribe({
      next: () => {
        alert('Product image replaced successfully.');
        this.loadProducts();
        input.value = '';
      },
      error: (error) => {
        console.error('Replacing image failed:', error);
        alert(error.error?.message || 'Unable to replace image.');
        input.value = '';
      }
    });
  }

  // ---------------- ADD IMAGE TO EXISTING BRAND ----------------

  onAddProductImageSelected(
    event: Event,
    brandId: number
  ): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    this.productService.uploadProductImages(
      brandId,
      [file]
    ).subscribe({
      next: () => {
        alert('Product image added successfully.');
        this.loadProducts();
        input.value = '';
      },
      error: (error) => {
        console.error('Adding image failed:', error);
        alert(error.error?.message || 'Unable to add image.');
        input.value = '';
      }
    });
  }

  // ---------------- DELETE PRODUCT ----------------

  deleteProduct(productId: number): void {
    const confirmed = confirm(
      'Are you sure you want to delete this product?'
    );

    if (!confirmed) {
      return;
    }

    this.productService.deleteProduct(productId).subscribe({
      next: () => {
        alert('Product deleted successfully.');
        this.loadProducts();
      },
      error: (error) => {
        console.error('Deleting product failed:', error);
        alert(error.error?.message || 'Unable to delete product.');
      }
    });
  }
}
