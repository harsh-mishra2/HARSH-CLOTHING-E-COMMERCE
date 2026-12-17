package com.order_service.dto;

public class OrderContactResponse {

    private Long orderId;
    private String email;
    private String phone;

    public OrderContactResponse() {
    }

    public OrderContactResponse(Long orderId, String email, String phone) {
        this.orderId = orderId;
        this.email = email;
        this.phone = phone;
    }

    public Long getOrderId() {
        return orderId;
    }

    public String getEmail() {
        return email;
    }

    public String getPhone() {
        return phone;
    }
}