
package com.payment_service.repository;

import com.payment_service.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PaymentRepository
        extends JpaRepository<Payment, Long> {

    Optional<Payment> findByCheckoutSessionId(String checkoutSessionId);

    Optional<Payment> findByOrderId(Long orderId);
}
