package com.example.itucafe.service;

import com.example.itucafe.dto.LoginRequest;
import com.example.itucafe.dto.UserResponse;
import com.example.itucafe.entity.User;
import com.example.itucafe.exception.InvalidCredentialsException;
import com.example.itucafe.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private AuthService authService;

    @Test
    void returnsUserWhenPasswordMatches() {
        when(userRepository.findByUsername("ahmet"))
                .thenReturn(Optional.of(new User(1L, "ahmet", "ahmet123", "Ahmet Cirit", 3)));

        UserResponse response = authService.login(new LoginRequest("ahmet", "ahmet123"));

        assertThat(response.id()).isEqualTo(1L);
        assertThat(response.stars()).isEqualTo(3);
    }

    @Test
    void rejectsWrongPassword() {
        when(userRepository.findByUsername("ahmet"))
                .thenReturn(Optional.of(new User(1L, "ahmet", "ahmet123", "Ahmet Cirit", 3)));

        assertThatThrownBy(() -> authService.login(new LoginRequest("ahmet", "wrong")))
                .isInstanceOf(InvalidCredentialsException.class);
    }

    @Test
    void rejectsUnknownUser() {
        when(userRepository.findByUsername("nobody")).thenReturn(Optional.empty());

        assertThatThrownBy(() -> authService.login(new LoginRequest("nobody", "x")))
                .isInstanceOf(InvalidCredentialsException.class);
    }
}
