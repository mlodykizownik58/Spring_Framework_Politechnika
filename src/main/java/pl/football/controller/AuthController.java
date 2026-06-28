package pl.football.controller;

import org.springframework.web.bind.annotation.*;
import pl.football.dto.LoginResponse;
import pl.football.model.User;
import pl.football.service.AuthService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(
        origins = "http://localhost:5173",
        methods = {
                RequestMethod.GET,
                RequestMethod.POST
        }
)
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public String register(@RequestBody User user) {

        if (user.getFirstName() == null || user.getFirstName().trim().isEmpty()) {
            throw new RuntimeException("Imię jest wymagane.");
        }

        if (user.getLastName() == null || user.getLastName().trim().isEmpty()) {
            throw new RuntimeException("Nazwisko jest wymagane.");
        }

        if (user.getEmail() == null || !user.getEmail().contains("@")) {
            throw new RuntimeException("Podaj poprawny adres email.");
        }

        if (user.getPassword() == null || user.getPassword().length() < 6) {
            throw new RuntimeException("Hasło musi mieć minimum 6 znaków.");
        }

        authService.register(user);

        return "Konto utworzone. Link aktywacyjny został wysłany na podany adres email.";
    }

    @GetMapping("/confirm")
    public String confirm(@RequestParam("token") String token) {
        return authService.confirmRegistration(token);
    }

    @PostMapping("/login")
    public LoginResponse login(@RequestBody User user) {
        return authService.login(user);
    }
}