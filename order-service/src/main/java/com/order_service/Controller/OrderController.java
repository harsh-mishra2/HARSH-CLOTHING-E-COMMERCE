
package com.order_service.Controller;

import com.order_service.dto.OrderContactResponse;
import com.order_service.dto.OrderRequest;
import com.order_service.entity.Order;
import com.order_service.entity.OrderStatus;
import com.order_service.service.OrderService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/order")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // PLACE ORDER
    @PostMapping("/place/{cartUuid}")
    public ResponseEntity<Order> placeOrder(
            @PathVariable String cartUuid,
            @RequestBody OrderRequest request) {

        Order order = orderService.placeOrder(cartUuid, request);

        return ResponseEntity.ok(order);
    }

    // UPDATE ORDER STATUS
    @PutMapping("/{id}/status")
    public void updateStatus(
            @PathVariable Long id,
            @RequestParam OrderStatus status) {

        orderService.updateStatus(id, status);
    }

    // PAYMENT SUCCESS

    @PutMapping("/payment-success/{id}")
    public ResponseEntity<String> paymentSuccess(
            @PathVariable Long id) {

        orderService.paymentSuccess(id);

        return ResponseEntity.ok("Order Confirmed");
    }

    @GetMapping("/{id}/contact")
    public ResponseEntity<OrderContactResponse> getOrderContact(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                orderService.getOrderContact(id)
        );
    }

    @GetMapping("/my-orders")
    public ResponseEntity<List<Order>> getMyOrders(
            @RequestHeader("X-User-Email") String email) {

        return ResponseEntity.ok(
                orderService.getMyOrders(email)
        );
    }


    // ADMIN: GET ALL ORDERS
    @GetMapping("/all")
    public ResponseEntity<List<Order>> getAllOrders() {

        return ResponseEntity.ok(
                orderService.getAllOrders()
        );

    }

}
