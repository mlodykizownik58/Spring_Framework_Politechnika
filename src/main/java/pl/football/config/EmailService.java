package pl.football.service;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendActivationEmail(String to, String activationLink) {
        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(to);
        message.setSubject("Aktywacja konta - Football Tickets");
        message.setText(
                "Dzień dobry,\n\n" +
                        "Dziękujemy za rejestrację w systemie Football Tickets.\n\n" +
                        "Aby aktywować konto, kliknij w poniższy link:\n" +
                        activationLink + "\n\n" +
                        "Link jest ważny przez 24 godziny.\n\n" +
                        "Pozdrawiamy,\nFootball Tickets"
        );

        mailSender.send(message);
    }
}