package com.example.itucafe.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record PurchaseResponse(Long id, String coffeeName, BigDecimal price, int starsEarned,
                               int totalStars, LocalDateTime purchasedAt) {
}
