package com.example.portfolio.contact;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
public class EmailService {
    private static final Logger log = LoggerFactory.getLogger(EmailService.class);

    private final JavaMailSender sender;
    private final String mailAddress;

    public EmailService(JavaMailSender sender,
                        @Value("${spring.mail.username:}") String mailAddress) {
        this.sender = sender;
        this.mailAddress = mailAddress;
    }

    @Async
    public void send(ContactMessage m) {
        if (mailAddress == null || mailAddress.isBlank()) {
            log.warn("Mail username is not configured; skipping email notification for contact message {}", m.getId());
            return;
        }
        try {
            SimpleMailMessage mail = new SimpleMailMessage();
            mail.setFrom(mailAddress);
            mail.setTo(mailAddress);
            mail.setReplyTo(m.getEmail());
            mail.setSubject("New portfolio message from " + m.getName());
            mail.setText("Name: " + m.getName() + "\nEmail: " + m.getEmail() + "\n\n" + m.getMessage());
            sender.send(mail);
        } catch (MailException ex) {
            log.error("Failed to send portfolio contact notification email for message {}", m.getId(), ex);
        }
    }
}
