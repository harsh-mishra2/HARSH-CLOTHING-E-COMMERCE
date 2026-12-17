
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { ProductService } from '../../../core/services/product.service';
import {
  InventoryService,
  InventoryResponse
} from '../../../core/services/inventory.service';

import { Category } from '../../../app/models/category.model';

import { forkJoin } from 'rxjs';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-inventory-management',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './inventory-management.html',
  styleUrl: './inventory-management.css'
})
export class InventoryManagement implements OnInit {

  inventory: any[] = [];

  isLoading = false;
  errorMessage = '';

  constructor(
    private productService: ProductService,
    private inventoryService: InventoryService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadInventory();
  }

  // LOAD PRODUCT DETAILS AND ACTUAL INVENTORY
  loadInventory(): void {

    this.isLoading = true;
    this.errorMessage = '';

    forkJoin({
      categoriesResponse: this.productService.getCategories(),
      inventoryResponse: this.inventoryService.getAllInventory()
    })
    .pipe(
      finalize(() => {
        this.isLoading = false;
        this.cdr.detectChanges();
      })
    )
    .subscribe({

      next: ({ categoriesResponse, inventoryResponse }) => {

        const categories: Category[] = categoriesResponse.data ?? [];

        const inventoryMap = new Map<number, InventoryResponse>();

        for (const record of inventoryResponse) {
          inventoryMap.set(Number(record.productId), record);
        }

        const inventoryRows: any[] = [];

        for (const category of categories) {

          for (const subCategory of category.subCategories ?? []) {

            for (const product of (subCategory as any).products ?? []) {

              const productId = Number(product.id);
              const stockRecord = inventoryMap.get(productId);

              const brandNames = (product.brands ?? [])
                .map((brand: any) => brand.name)
                .filter(Boolean)
                .join(', ');

              inventoryRows.push({

                productId: productId,

                categoryName: category.name,

                subCategoryName: subCategory.name,

                productName: product.name,

                brandName: brandNames || 'N/A',

                stock: stockRecord
                  ? stockRecord.quantity
                  : null,

                inventoryId: stockRecord?.id ?? null

              });

            }

          }

        }

        this.inventory = inventoryRows;

        console.log('Actual Inventory:', inventoryResponse);
        console.log('Inventory Dashboard:', this.inventory);

      },

      error: (error) => {

        console.error('Inventory API Error:', error);

        this.errorMessage = 'Unable to load inventory.';

      }

    });

  }

  // UPDATE STOCK
 
updateStock(item: any, quantity: number): void {

  if (!Number.isInteger(quantity) || quantity < 0) {
    alert('Please enter a valid stock quantity.');
    return;
  }

  if (!item.productId) {
    alert('Product ID is missing.');
    return;
  }

  this.inventoryService.updateQuantity(item.productId, quantity)
    .pipe(
      finalize(() => {
        this.cdr.detectChanges();
      })
    )
    .subscribe({

      next: (response) => {

        item.stock = response.quantity;
        item.inventoryId = response.id;

        alert('Inventory updated successfully.');

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error('Inventory Update Error:', error);

        alert('Unable to update inventory.');

      }

    });

}


  getTotalStock(): number {

    return this.inventory.reduce(
      (total, item) => total + (item.stock ?? 0),
      0
    );

  }

  getLowStockCount(): number {

    return this.inventory.filter(
      item => item.stock !== null &&
              item.stock > 0 &&
              item.stock <= 5
    ).length;

  }

  getOutOfStockCount(): number {

    return this.inventory.filter(
      item => item.stock === 0
    ).length;

  }

  getStockStatus(stock: number | null): string {

    if (stock === null) {
      return 'Not Added';
    }

    if (stock === 0) {
      return 'Out of Stock';
    }

    if (stock <= 5) {
      return 'Low Stock';
    }

    return 'In Stock';

  }

}
