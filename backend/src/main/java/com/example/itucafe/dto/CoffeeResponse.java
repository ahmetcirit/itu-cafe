package com.example.itucafe.dto;

import com.example.itucafe.entity.Coffee;

import java.math.BigDecimal;

public record CoffeeResponse(Long id, String name, String description, BigDecimal price, String imageUrl) {

    public static CoffeeResponse from(Coffee coffee) {
        return new CoffeeResponse(coffee.getId(), coffee.getName(), coffee.getDescription(), coffee.getPrice(),
                coffee.getImageUrl());
    }
}
