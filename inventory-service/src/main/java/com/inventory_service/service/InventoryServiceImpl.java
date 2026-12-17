package com.inventory_service.service;



import com.inventory_service.dto.InventoryRequest;
import com.inventory_service.entity.Inventory;
import com.inventory_service.repository.InventoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class InventoryServiceImpl implements InventoryService {

    @Autowired
    private InventoryRepository repository;

    @Override
    public boolean reserve(InventoryRequest request) {

        Inventory inventory = repository.findByProductId(request.getProductId())
                .orElse(null);

        if (inventory == null) {
            return false;
        }

        if (inventory.getQuantity() < request.getQuantity()) {
            return false;
        }

        inventory.setQuantity(
                inventory.getQuantity() - request.getQuantity());

        repository.save(inventory);

        return true;
    }

    @Override
    public void release(InventoryRequest request) {

        Inventory inventory = repository.findByProductId(request.getProductId())
                .orElse(null);

        if (inventory != null) {

            inventory.setQuantity(
                    inventory.getQuantity() + request.getQuantity());

            repository.save(inventory);
        }
    }

    @Override
    public List<Inventory> getAllInventory() {
        return repository.findAllByOrderByIdDesc();
    }


    @Override
    public Inventory updateQuantity(Long productId, Integer quantity) {

        if (quantity == null || quantity < 0) {
            throw new IllegalArgumentException(
                    "Quantity cannot be negative."
            );
        }

        Inventory inventory = repository.findByProductId(productId)
                .orElseGet(() -> {
                    Inventory newInventory = new Inventory();
                    newInventory.setProductId(productId);
                    newInventory.setQuantity(0);
                    return newInventory;
                });

        inventory.setQuantity(quantity);

        return repository.save(inventory);
    }


}
