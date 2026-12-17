
package com.payment_service.service;

import com.payment_service.client.OrderFeignClient;
import com.payment_service.dto.OrderContactResponse;
import com.payment_service.dto.OrderEvent;
import com.payment_service.dto.PaymentRequest;
import com.payment_service.dto.PaymentResponse;
import com.payment_service.entity.Payment;
import com.payment_service.entity.PaymentStatus;
import com.payment_service.kafka.PaymentProducer;
import com.payment_service.repository.PaymentRepository;

import com.stripe.exception.StripeException;
import com.stripe.model.checkout.Session;
import com.stripe.param.checkout.SessionCreateParams;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Service
public class PaymentService {

    private final PaymentRepository repository;
    private final OrderFeignClient orderFeignClient;
    private final PaymentProducer paymentProducer;

    public PaymentService(
            PaymentRepository repository,
            OrderFeignClient orderFeignClient,
            PaymentProducer paymentProducer) {

        this.repository = repository;
        this.orderFeignClient = orderFeignClient;
        this.paymentProducer = paymentProducer;
    }

    // CREATE STRIPE CHECKOUT SESSION
    public PaymentResponse makePayment(PaymentRequest request)
            throws StripeException {

        SessionCreateParams.LineItem.PriceData.ProductData productData =
                SessionCreateParams.LineItem.PriceData.ProductData.builder()
                        .setName("Order : " + request.getOrderId())
                        .build();

        SessionCreateParams.LineItem.PriceData priceData =
                SessionCreateParams.LineItem.PriceData.builder()
                        .setCurrency(request.getCurrency())
                        .setUnitAmount(
                                request.getAmount()
                                        .multiply(BigDecimal.valueOf(100))
                                        .longValue()
                        )
                        .setProductData(productData)
                        .build();

        SessionCreateParams.LineItem lineItem =
                SessionCreateParams.LineItem.builder()
                        .setQuantity(1L)
                        .setPriceData(priceData)
                        .build();

        SessionCreateParams params =
                SessionCreateParams.builder()
                        .setMode(SessionCreateParams.Mode.PAYMENT)
                        .setSuccessUrl(
                                "http://localhost:4200/payment-success?session_id={CHECKOUT_SESSION_ID}"
                        )
                        .setCancelUrl("http://localhost:4200/checkout")
                        .putMetadata("orderId", request.getOrderId().toString())
                        .addLineItem(lineItem)
                        .build();

        Session session = Session.create(params);

        Payment payment = new Payment();

        payment.setOrderId(request.getOrderId());
        payment.setAmount(request.getAmount());
        payment.setCheckoutSessionId(session.getId());
        payment.setStatus(PaymentStatus.PENDING);
        payment.setPaymentDate(LocalDateTime.now());

        repository.save(payment);

        PaymentResponse response = new PaymentResponse();

        response.setPaymentId(session.getId());
        response.setCheckoutUrl(session.getUrl());
        response.setStatus("PENDING");

        return response;
    }

    // VERIFY PAYMENT WITH STRIPE
    @Transactional
    public String verifyPayment(String sessionId)
            throws StripeException {

        // 1. Retrieve actual session from Stripe
        Session session = Session.retrieve(sessionId);

        // 2. Verify payment status
        if (!"paid".equals(session.getPaymentStatus())) {
            return "Payment is not completed";
        }

        // 3. Find payment record
        Payment payment = repository
                .findByCheckoutSessionId(sessionId)
                .orElseThrow(() ->
                        new RuntimeException("Payment record not found")
                );

        // 4. Prevent duplicate Kafka events
        if (payment.getStatus() == PaymentStatus.SUCCESS) {
            return "Payment already verified";
        }

        // 5. Verify amount and currency
        long expectedAmount = payment.getAmount()
                .multiply(BigDecimal.valueOf(100))
                .longValue();

        if (!Long.valueOf(expectedAmount).equals(session.getAmountTotal())) {
            throw new RuntimeException("Payment amount mismatch");
        }

        // 6. Confirm order
        Long orderId = payment.getOrderId();

        orderFeignClient.paymentSuccess(orderId);

        // 7. Update payment status
        payment.setStatus(PaymentStatus.SUCCESS);
        repository.save(payment);

        // 8. Fetch customer contact details
        OrderContactResponse contact =
                orderFeignClient.getOrderContact(orderId);

        // 9. Create Kafka event
        OrderEvent event = new OrderEvent();

        event.setOrderId(orderId);
        event.setEmail(contact.getEmail());
        event.setMobile(contact.getPhone());
        event.setStatus("success");

        // 10. Publish event
        paymentProducer.sendOrderEvent(event);

        return "Payment successful. Order confirmed and notification event sent.";
    }
}
