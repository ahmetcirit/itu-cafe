package com.example.itucafe.service;

import com.example.itucafe.dto.LoginRequest;
import com.example.itucafe.dto.UserResponse;
import com.example.itucafe.exception.InvalidCredentialsException;
import com.example.itucafe.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;

    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    /** DEMO ONLY: compares plain-text passwords. */
    @Transactional(readOnly = true)
    public UserResponse login(LoginRequest request) {
        return userRepository.findByUsername(request.username())
                .filter(user -> user.getPassword().equals(request.password()))
                .map(UserResponse::from)
                .orElseThrow(InvalidCredentialsException::new);
    }
}
