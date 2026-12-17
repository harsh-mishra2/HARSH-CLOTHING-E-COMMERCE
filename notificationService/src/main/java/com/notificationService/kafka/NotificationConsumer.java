package com.notificationService.kafka;




import com.notificationService.dto.OrderEvent;
import com.notificationService.service.EmailService;
import com.notificationService.service.SmsService;
import com.notificationService.service.WhatsAppService;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

import java.util.Objects;

@Service
public class NotificationConsumer {

private final EmailService emailService;
private final  SmsService smsService;
private final WhatsAppService whatsAppService;

    public NotificationConsumer(EmailService emailService, SmsService smsService, WhatsAppService whatsAppService) {
        this.emailService = emailService;
        this.smsService = smsService;
        this.whatsAppService = whatsAppService;
    }

    @KafkaListener(
            topics = "order-events",
            groupId = "notification-group"
    )
    public void consume(OrderEvent event) {

        System.out.println("========== KAFKA EVENT RECEIVED ==========");
        System.out.println("Order ID: " + event.getOrderId());
        System.out.println("Email: " + event.getEmail());
        System.out.println("Mobile: " + event.getMobile());
        System.out.println("Status: " + event.getStatus());

        if ("success".equalsIgnoreCase(event.getStatus())) {

            try {
                emailService.sendEmail(
                        event.getEmail(),
                        "Transaction Completed",
                        "Your order is placed successfully: " + event.getOrderId()
                );
                System.out.println("EMAIL SENT SUCCESSFULLY");
            } catch (Exception e) {
                System.err.println("EMAIL FAILED: " + e.getMessage());
            }

            try {
                smsService.sendSms(
                        event.getMobile(),
                        "Transaction Completed"
                );
                System.out.println("SMS SENT SUCCESSFULLY");
            } catch (Exception e) {
                System.err.println("SMS FAILED: " + e.getMessage());
            }

            try {
                whatsAppService.sendWhatsApp(
                        event.getMobile(),
                        "Transaction Completed"
                );
                System.out.println("WHATSAPP SENT SUCCESSFULLY");
            } catch (Exception e) {
                System.err.println("WHATSAPP FAILED: " + e.getMessage());
            }

        } else {
            System.out.println("Payment status is not success. Notifications skipped.");
        }
    }
}
