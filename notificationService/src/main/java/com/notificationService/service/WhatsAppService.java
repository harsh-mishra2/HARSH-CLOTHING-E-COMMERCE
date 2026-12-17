
package com.notificationService.service;

import com.twilio.rest.api.v2010.account.Message;
import com.twilio.type.PhoneNumber;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class WhatsAppService {

    @Value("${twilio.whatsapp.number}")
    private String whatsappNumber;

    public String sendWhatsApp(String to, String message) {

        String recipient = formatIndianNumber(to);

        System.out.println("WhatsApp To = whatsapp:" + recipient);
        System.out.println("WhatsApp From = " + whatsappNumber);

        Message whatsapp = Message.creator(
                new PhoneNumber("whatsapp:" + recipient),
                new PhoneNumber(whatsappNumber),
                message
        ).create();

        System.out.println("WhatsApp SID = " + whatsapp.getSid());
        System.out.println("WhatsApp Status = " + whatsapp.getStatus());

        return whatsapp.getSid();
    }

    private String formatIndianNumber(String number) {

        String cleaned = number.replaceAll("[\\s-]", "");

        if (cleaned.matches("\\d{10}")) {
            return "+91" + cleaned;
        }

        if (cleaned.matches("91\\d{10}")) {
            return "+" + cleaned;
        }

        if (cleaned.matches("\\+91\\d{10}")) {
            return cleaned;
        }

        throw new IllegalArgumentException(
                "Invalid Indian mobile number: " + number
        );
    }
}
