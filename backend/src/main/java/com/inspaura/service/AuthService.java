package com.inspaura.service;

import com.inspaura.dto.AuthResponse;
import com.inspaura.dto.LoginRequest;
import com.inspaura.dto.RegisterRequest;
import com.inspaura.dto.UserDTO;
import com.inspaura.model.User;
import com.inspaura.repository.UserRepository;
import com.inspaura.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider tokenProvider;
    private final AuthenticationManager authenticationManager;

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        log.info("Registering new user: {}", request.getEmail());

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already in use");
        }

        User user = new User();
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setName(request.getName());

        user = userRepository.save(user);
        log.info("User registered successfully: {}", user.getId());

        String token = tokenProvider.generateToken(user.getEmail());
        UserDTO userDTO = new UserDTO(user.getId(), user.getEmail(), user.getName(), user.getAvatar());

        return new AuthResponse(token, userDTO);
    }

    public AuthResponse login(LoginRequest request) {
        log.info("User login attempt: {}", request.getEmail());

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        String token = tokenProvider.generateToken(user.getEmail());
        UserDTO userDTO = new UserDTO(user.getId(), user.getEmail(), user.getName(), user.getAvatar());

        log.info("User logged in successfully: {}", user.getId());
        return new AuthResponse(token, userDTO);
    }
}
