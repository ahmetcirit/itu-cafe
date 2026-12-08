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
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Clock;
import java.time.LocalDateTime;

@Service
public class PurchaseService {

    /** Every coffee earns one star. */
    static final int STARS_PER_PURCHASE = 1;

    private final UserRepository userRepository;
    private final CoffeeRepository coffeeRepository;
    private final PurchaseRepository purchaseRepository;
    private final Clock clock;

    public PurchaseService(UserRepository userRepository, CoffeeRepository coffeeRepository,
                           PurchaseRepository purchaseRepository, Clock clock) {
        this.userRepository = userRepository;
        this.coffeeRepository = coffeeRepository;
        this.purchaseRepository = purchaseRepository;
        this.clock = clock;
    }

    @Transactional
    public PurchaseResponse purchase(PurchaseRequest request) {
        User user = userRepository.findById(request.userId())
                .orElseThrow(() -> new NotFoundException("User not found: " + request.userId()));
        Coffee coffee = coffeeRepository.findById(request.coffeeId())
                .filter(Coffee::isActive)
                .orElseThrow(() -> new NotFoundException("Coffee not found: " + request.coffeeId()));

        user.addStars(STARS_PER_PURCHASE);
        Purchase purchase = purchaseRepository.save(
                new Purchase(user, coffee, coffee.getPrice(), STARS_PER_PURCHASE, LocalDateTime.now(clock)));

        return new PurchaseResponse(purchase.getId(), coffee.getName(), purchase.getPrice(),
                purchase.getStarsEarned(), user.getStars(), purchase.getPurchasedAt());
    }
}
