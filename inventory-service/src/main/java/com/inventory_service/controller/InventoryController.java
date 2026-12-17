
package com.inventory_service.controller;

import com.inventory_service.dto.InventoryRequest;
import com.inventory_service.entity.Inventory;
import com.inventory_service.service.InventoryService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/inventory")
public class InventoryController {

    @Autowired
    private InventoryService service;

    // RESERVE INVENTORY
    @PostMapping("/reserve")
    public boolean reserve(@RequestBody InventoryRequest request) {
        return service.reserve(request);
    }

    // RELEASE INVENTORY
    @PostMapping("/release")
    public String release(@RequestBody InventoryRequest request) {
        service.release(request);
        return "Inventory Released";
    }

    // GET ALL INVENTORY
    @GetMapping("/all")
    public List<Inventory> getAllInventory() {
        return service.getAllInventory();
    }

    // UPDATE INVENTORY QUANTITY
    @PutMapping("/{productId}")
    public Inventory updateQuantity(
            @PathVariable Long productId,
            @RequestParam Integer quantity) {

        return service.updateQuantity(productId, quantity);
    }
}
