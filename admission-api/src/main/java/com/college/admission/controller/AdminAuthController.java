package com.college.admission.controller;

import com.college.admission.dto.AdminLoginRequest;
import com.college.admission.dto.AdminLoginResponse;
import com.college.admission.service.AdminAuthService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Duration;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminAuthController {

    private final AdminAuthService adminAuthService;
    private final long expirationMs;
    private final boolean cookieSecure;

    public AdminAuthController(
            AdminAuthService adminAuthService,
            @Value("${app.jwt.expiration-ms}") long expirationMs,
            @Value("${app.auth.cookie-secure:false}") boolean cookieSecure) {
        this.adminAuthService = adminAuthService;
        this.expirationMs = expirationMs;
        this.cookieSecure = cookieSecure;
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, String>> login(
            @Valid @RequestBody AdminLoginRequest request) {

        AdminLoginResponse loginResponse =
                adminAuthService.login(request);

        ResponseCookie cookie = ResponseCookie
                .from("ADMIN_TOKEN", loginResponse.getToken())
                .httpOnly(true)
                .secure(cookieSecure)
                .sameSite(cookieSecure ? "None" : "Lax")
                .path("/")
                .maxAge(Duration.ofMillis(expirationMs))
                .build();

        Map<String, String> responseBody = Map.of(
                "username", loginResponse.getUsername(),
                "role", loginResponse.getRole()
        );

        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(responseBody);
    }

    @PostMapping("/logout")
    public ResponseEntity<Map<String, String>> logout() {
        ResponseCookie cookie = ResponseCookie
                .from("ADMIN_TOKEN", "")
                .httpOnly(true)
                .secure(cookieSecure)
                .sameSite("None")
                .path("/")
                .maxAge(Duration.ZERO)
                .build();

        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(Map.of("message", "Logged out successfully"));
    }
}
