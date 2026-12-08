package com.college.admission.security;

import com.college.admission.entity.AdminUser;
import com.college.admission.repository.AdminUserRepository;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import org.springframework.http.HttpMethod;

import java.io.IOException;
import java.util.List;
import java.util.Optional;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final AdminUserRepository adminUserRepository;

    public JwtAuthenticationFilter(
            JwtService jwtService,
            AdminUserRepository adminUserRepository) {
        this.jwtService = jwtService;
        this.adminUserRepository = adminUserRepository;
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        return HttpMethod.POST.matches(request.getMethod())
                && "/api/admin/login".equals(request.getServletPath());
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {

        String token = null;

        // Read JWT from the HttpOnly cookie.
        Cookie[] cookies = request.getCookies();

        if (cookies != null) {
            for (Cookie cookie : cookies) {
                if ("ADMIN_TOKEN".equals(cookie.getName())) {
                    token = cookie.getValue();
                    break;
                }
            }
        }

        // No cookie: continue; Spring Security will protect restricted routes.
        if (token == null || token.isBlank()) {
            filterChain.doFilter(request, response);
            return;
        }

        try {
            Claims claims = jwtService.extractClaims(token);

            String username = claims.getSubject();
            String tokenRole = claims.get("role", String.class);

            if (username == null || tokenRole == null) {
                rejectToken(response);
                return;
            }

            if (SecurityContextHolder.getContext()
                    .getAuthentication() != null) {
                filterChain.doFilter(request, response);
                return;
            }

            Optional<AdminUser> adminOptional =
                    adminUserRepository.findByUsername(username);

            if (adminOptional.isEmpty()) {
                rejectToken(response);
                return;
            }

            AdminUser admin = adminOptional.get();

            if (!Boolean.TRUE.equals(admin.getEnabled())) {
                rejectToken(response);
                return;
            }

            if (admin.getRole() == null
                    || !tokenRole.equals(admin.getRole())) {
                rejectToken(response);
                return;
            }

            var authorities = List.of(
                    new SimpleGrantedAuthority(
                            "ROLE_" + admin.getRole()
                    )
            );

            var authentication =
                    new UsernamePasswordAuthenticationToken(
                            admin.getUsername(),
                            null,
                            authorities
                    );

            SecurityContextHolder.getContext()
                    .setAuthentication(authentication);

        } catch (JwtException | IllegalArgumentException exception) {
            rejectToken(response);
            return;
        }

        filterChain.doFilter(request, response);
    }

    private void rejectToken(HttpServletResponse response)
            throws IOException {

        SecurityContextHolder.clearContext();

        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
        response.setContentType("application/json");
        response.getWriter().write(
                "{\"message\":\"Invalid, expired, or unauthorized token\"}"
        );
    }
}
