package com.payment_service.client;

import com.payment_service.dto.OrderContactResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;

@FeignClient(name = "ORDER-SERVICE")
public interface OrderFeignClient {

    // Update order after successful payment
    @PutMapping("/api/v1/order/payment-success/{id}")
    void paymentSuccess(@PathVariable("id") Long id);

    // Fetch customer email and phone
    @GetMapping("/api/v1/order/{id}/contact")
    OrderContactResponse getOrderContact(@PathVariable("id") Long id);
}