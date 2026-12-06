package com.example.itucafe.dto;

import com.example.itucafe.entity.Purchase;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record PurchaseHistoryItem(Long id, String coffeeName, String coffeeImageUrl, BigDecimal price,
                                  int starsEarned, LocalDateTime purchasedAt) {

    public static PurchaseHistoryItem from(Purchase purchase) {
        return new PurchaseHistoryItem(purchase.getId(), purchase.getCoffee().getName(),
                purchase.getCoffee().getImageUrl(), purchase.getPrice(), purchase.getStarsEarned(),
                purchase.getPurchasedAt());
    }
}
