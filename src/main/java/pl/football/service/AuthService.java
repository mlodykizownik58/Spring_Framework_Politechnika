package pl.football.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import pl.football.dto.LoginResponse;
import pl.football.model.RegistrationToken;
import pl.football.model.Role;
import pl.football.model.User;
import pl.football.repository.RegistrationTokenRepository;
import pl.football.repository.RoleRepository;
import pl.football.repository.UserRepository;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final RegistrationTokenRepository tokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;

    public AuthService(
            UserRepository userRepository,
            RoleRepository roleRepository,
            RegistrationTokenRepository tokenRepository,
            PasswordEncoder passwordEncoder,
            EmailService emailService) {

        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.tokenRepository = tokenRepository;
        this.passwordEncoder = passwordEncoder;
        this.emailService = emailService;
    }

    public String register(User user) {
        User existingUser = userRepository.findByEmail(user.getEmail());

        if (existingUser != null) {
            throw new RuntimeException("Użytkownik już istnieje.");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setEnabled(false);

        Role clientRole = roleRepository.findByName("KLIENT");

        if (clientRole == null) {
            throw new RuntimeException("Brak roli KLIENT.");
        }

        user.getRoles().add(clientRole);
        userRepository.save(user);

        String tokenValue = UUID.randomUUID().toString();

        RegistrationToken token = new RegistrationToken();
        token.setToken(tokenValue);
        token.setUser(user);
        token.setExpiryDate(LocalDateTime.now().plusDays(1));

        tokenRepository.save(token);

        String activationLink =
                "http://localhost:8080/ProjektKAPJBilety/api/auth/confirm?token=" + tokenValue;

        emailService.sendActivationEmail(user.getEmail(), activationLink);

        return tokenValue;
    }

    public String confirmRegistration(String tokenValue) {
        RegistrationToken token = tokenRepository.findByToken(tokenValue);

        if (token == null) {
            throw new RuntimeException("Nieprawidłowy token.");
        }

        if (token.getExpiryDate().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("Token wygasł.");
        }

        User user = token.getUser();
        user.setEnabled(true);

        userRepository.update(user);

        return "Konto zostalo aktywowane.";
    }

    public LoginResponse login(User loginUser) {
        User user = userRepository.findByEmail(loginUser.getEmail());

        if (user == null) {
            throw new RuntimeException("Nieprawidłowy email lub hasło.");
        }

        if (!passwordEncoder.matches(loginUser.getPassword(), user.getPassword())) {
            throw new RuntimeException("Nieprawidłowy email lub hasło.");
        }

        if (!Boolean.TRUE.equals(user.getEnabled())) {
            throw new RuntimeException("Konto nie zostało aktywowane.");
        }

        String roleName = user.getRoles()
                .stream()
                .findFirst()
                .map(Role::getName)
                .orElse("KLIENT");

        return new LoginResponse(
                "Zalogowano poprawnie.",
                user.getEmail(),
                roleName
        );
    }
}