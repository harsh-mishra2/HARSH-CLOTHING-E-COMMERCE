
package com.notificationService.service;

import com.twilio.rest.api.v2010.account.Message;
import com.twilio.type.PhoneNumber;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class SmsService {

    @Value("${twilio.phone.number}")
    private String fromNumber;

    @PostConstruct
    public void init() {
        System.out.println("Twilio SMS From Number = " + fromNumber);
    }

    public String sendSms(String to, String message) {

        String recipient = formatIndianNumber(to);

        System.out.println("SMS To = " + recipient);
        System.out.println("SMS From = " + fromNumber);

        Message sms = Message.creator(
                new PhoneNumber(recipient),
                new PhoneNumber(fromNumber),
                message
        ).create();

        System.out.println("SMS SID = " + sms.getSid());
        System.out.println("SMS Status = " + sms.getStatus());

        return sms.getSid();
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
