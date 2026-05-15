package com.mavision.monitronix.service;

import com.mavision.monitronix.dto.request.LoginRequest;
import com.mavision.monitronix.dto.response.AuthResponse;
import com.mavision.monitronix.entity.User;
import com.mavision.monitronix.repository.UserRepository;
import com.mavision.monitronix.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {

    private final UserRepository userRepository;
    private final JwtTokenProvider jwtTokenProvider;
    private final AuthenticationManager authenticationManager;

    @Transactional
    public AuthResponse login(LoginRequest request) {
        Authentication auth = authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        User user = (User) auth.getPrincipal();
        user.setLastLogin(LocalDateTime.now());
        userRepository.save(user);

        String accessToken = jwtTokenProvider.generateToken(user);
        String refreshToken = jwtTokenProvider.generateRefreshToken(user);

        log.info("User {} logged in successfully", user.getEmail());

        return AuthResponse.builder()
            .accessToken(accessToken)
            .refreshToken(refreshToken)
            .email(user.getEmail())
            .fullName(user.getFullName())
            .role(user.getRole().name())
            .tenantId(user.getTenant() != null ? user.getTenant().getId() : null)
            .tenantName(user.getTenant() != null ? user.getTenant().getCompanyName() : null)
            .build();
    }
}
