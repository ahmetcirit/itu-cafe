package com.example.itucafe.dto;

import jakarta.validation.constraints.NotNull;

public record PurchaseRequest(@NotNull Long userId, @NotNull Long coffeeId) {
}
