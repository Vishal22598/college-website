package com.college.admission.config;

import com.college.admission.entity.AdminUser;
import com.college.admission.repository.AdminUserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class AdminInitializer {

    @Bean
    public CommandLineRunner initializeAdmin(
            AdminUserRepository repository,
            PasswordEncoder passwordEncoder,
            @Value("${app.admin.username}") String username,
            @Value("${app.admin.password}") String password) {

        return args -> {
            if (repository.findByUsername(username).isPresent()) {
                System.out.println("Initial admin account already exists.");
                return;
            }

            if (password == null || password.isBlank()) {
                System.out.println(
                        "Initial admin not created: set ADMIN_PASSWORD first."
                );
                return;
            }

            AdminUser admin = new AdminUser();
            admin.setUsername(username);
            admin.setPasswordHash(passwordEncoder.encode(password));
            admin.setRole("ADMIN");
            admin.setEnabled(true);

            repository.save(admin);

            System.out.println("Initial admin account created.");
        };
    }
}
