package com.example.itucafe.service;

import com.example.itucafe.dto.PurchaseRequest;
import com.example.itucafe.dto.PurchaseResponse;
import com.example.itucafe.entity.Coffee;
import com.example.itucafe.entity.Purchase;
import com.example.itucafe.entity.User;
import com.example.itucafe.exception.NotFoundException;
import com.example.itucafe.repository.CoffeeRepository;
import com.example.itucafe.repository.PurchaseRepository;
import com.example.itucafe.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.Clock;
import java.time.Instant;
import java.time.ZoneId;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class PurchaseServiceTest {

    @Mock
    private UserRepository userRepository;
    @Mock
    private CoffeeRepository coffeeRepository;
    @Mock
    private PurchaseRepository purchaseRepository;

    private PurchaseService purchaseService;

    @BeforeEach
    void setUp() {
        Clock clock = Clock.fixed(Instant.parse("2026-12-07T10:00:00Z"), ZoneId.of("UTC"));
        purchaseService = new PurchaseService(userRepository, coffeeRepository, purchaseRepository, clock);
    }

    @Test
    void earnsOneStarPerPurchase() {
        User user = new User(1L, "ahmet", "ahmet123", "Ahmet Cirit", 4);
        Coffee latte = new Coffee(3L, "Latte", "Espresso with steamed milk.", new BigDecimal("70.00"), true);
        when(userRepository.findById(1L)).thenReturn(Optional.of(user));
        when(coffeeRepository.findById(3L)).thenReturn(Optional.of(latte));
        when(purchaseRepository.save(any(Purchase.class))).thenAnswer(inv -> inv.getArgument(0));

        PurchaseResponse response = purchaseService.purchase(new PurchaseRequest(1L, 3L));

        assertThat(response.starsEarned()).isEqualTo(1);
        assertThat(response.totalStars()).isEqualTo(5);
        assertThat(response.coffeeName()).isEqualTo("Latte");
        assertThat(response.price()).isEqualByComparingTo("70.00");
    }

    @Test
    void rejectsInactiveCoffee() {
        when(userRepository.findById(1L))
                .thenReturn(Optional.of(new User(1L, "ahmet", "ahmet123", "Ahmet Cirit", 0)));
        when(coffeeRepository.findById(9L))
                .thenReturn(Optional.of(new Coffee(9L, "Old", "Retired", BigDecimal.TEN, false)));

        assertThatThrownBy(() -> purchaseService.purchase(new PurchaseRequest(1L, 9L)))
                .isInstanceOf(NotFoundException.class);
        verify(purchaseRepository, never()).save(any());
    }

    @Test
    void rejectsUnknownUser() {
        when(userRepository.findById(42L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> purchaseService.purchase(new PurchaseRequest(42L, 1L)))
                .isInstanceOf(NotFoundException.class);
    }
}
