
package com.inventory_service.service;

import com.inventory_service.dto.InventoryRequest;
import com.inventory_service.entity.Inventory;

import java.util.List;

public interface InventoryService {

    boolean reserve(InventoryRequest request);

    void release(InventoryRequest request);

    List<Inventory> getAllInventory();

    Inventory updateQuantity(Long productId, Integer quantity);
}
