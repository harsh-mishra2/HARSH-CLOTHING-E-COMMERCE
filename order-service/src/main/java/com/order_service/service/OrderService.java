
package com.order_service.service;

import com.order_service.client.CartFeignClient;
import com.order_service.dto.CartDto;
import com.order_service.dto.CartItemDto;
import com.order_service.dto.OrderContactResponse;
import com.order_service.dto.OrderRequest;
import com.order_service.entity.Order;
import com.order_service.entity.OrderItem;
import com.order_service.entity.OrderStatus;
import com.order_service.repository.OrderRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final CartFeignClient cartFeignClient;

    public OrderService(
            OrderRepository orderRepository,
            CartFeignClient cartFeignClient) {

        this.orderRepository = orderRepository;
        this.cartFeignClient = cartFeignClient;
    }

    // PLACE ORDER
    @Transactional
    public Order placeOrder(String cartUuid, OrderRequest request) {

        // 1. Validate customer information
        if (request == null ||
                isBlank(request.getCustomerName()) ||
                isBlank(request.getPhone()) ||
                isBlank(request.getAddress()) ||
                isBlank(request.getCity()) ||
                isBlank(request.getState()) ||
                isBlank(request.getPincode())) {

            throw new IllegalArgumentException(
                    "Please provide complete delivery information"
            );
        }

        // 2. Fetch cart
        CartDto cart = cartFeignClient.getCart(cartUuid);

        if (cart == null ||
                cart.getItems() == null ||
                cart.getItems().isEmpty()) {

            throw new IllegalArgumentException("Cart is empty");
        }

        // 3. Create order
        Order order = new Order();

        order.setCartUuid(cartUuid);
        order.setOrderNumber(UUID.randomUUID().toString());
        order.setOrderDate(LocalDateTime.now());

        // 4. Save customer delivery details
        order.setCustomerName(request.getCustomerName());
        order.setEmail(request.getEmail());
        order.setPhone(request.getPhone());
        order.setAddress(request.getAddress());
        order.setCity(request.getCity());
        order.setState(request.getState());
        order.setPincode(request.getPincode());

        // 5. Add cart items
        BigDecimal total = BigDecimal.ZERO;

        for (CartItemDto item : cart.getItems()) {

            if (item.getQuantity() == null ||
                    item.getQuantity() <= 0 ||
                    item.getPrice() == null ||
                    item.getPrice().compareTo(BigDecimal.ZERO) < 0) {

                throw new IllegalArgumentException(
                        "Invalid cart item quantity or price"
                );
            }

            OrderItem orderItem = new OrderItem();

            orderItem.setProductId(item.getProductId());
            orderItem.setBrandId(item.getBrandId());
            orderItem.setQuantity(item.getQuantity());
            orderItem.setPrice(item.getPrice());
            orderItem.setOrder(order);

            order.getItems().add(orderItem);

            total = total.add(
                    item.getPrice().multiply(
                            BigDecimal.valueOf(item.getQuantity())
                    )
            );
        }

        // 6. Set total and status
        order.setTotalAmount(total);
        order.setStatus(OrderStatus.PAYMENT_PENDING);

        // 7. Save order
        return orderRepository.save(order);
    }

    // UPDATE ORDER STATUS
    public void updateStatus(Long id, OrderStatus status) {

        Order order = orderRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Order not found")
                );

        order.setStatus(status);

        orderRepository.save(order);
    }

    // PAYMENT SUCCESS
    public void paymentSuccess(Long id) {

        Order order = orderRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Order not found")
                );

        order.setStatus(OrderStatus.CONFIRMED);

        orderRepository.save(order);
    }

    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }

    public OrderContactResponse getOrderContact(Long id) {

        Order order = orderRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Order not found")
                );

        return new OrderContactResponse(
                order.getId(),
                order.getEmail(),
                order.getPhone()
        );
    }
    public List<Order> getMyOrders(String email) {

        System.out.println("========== MY ORDERS DEBUG ==========");

        System.out.println("EMAIL RECEIVED: " + email);

        List<Order> orders =
                orderRepository.findByEmailOrderByOrderDateDesc(email);

        System.out.println("ORDERS FOUND: " + orders.size());

        System.out.println("=====================================");

        return orders;
    }


    // ADMIN: GET ALL ORDERS
    public List<Order> getAllOrders() {

        return orderRepository.findAllByOrderByOrderDateDesc();

    }

}
