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
        String token = authService.register(user);

        return "Konto utworzone. Link aktywacyjny: http://localhost:8080/ProjektKAPJBilety/api/auth/confirm?token=" + token;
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