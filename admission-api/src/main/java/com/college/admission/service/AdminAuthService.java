package com.college.admission.service;

import com.college.admission.dto.AdminLoginRequest;
import com.college.admission.dto.AdminLoginResponse;
import com.college.admission.entity.AdminUser;
import com.college.admission.repository.AdminUserRepository;
import com.college.admission.security.JwtService;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AdminAuthService {

    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AdminAuthService(
            AdminUserRepository adminUserRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {
        this.adminUserRepository = adminUserRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public AdminLoginResponse login(AdminLoginRequest request) {

        AdminUser admin = adminUserRepository
                .findByUsername(request.getUsername().trim())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "Invalid username or password"
                ));

        if (!Boolean.TRUE.equals(admin.getEnabled())
                || !passwordEncoder.matches(
                request.getPassword(),
                admin.getPasswordHash())) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Invalid username or password"
            );
        }

        String token = jwtService.generateToken(
                admin.getUsername(),
                admin.getRole()
        );

        return new AdminLoginResponse(
                token,
                admin.getUsername(),
                admin.getRole()
        );
    }
}
