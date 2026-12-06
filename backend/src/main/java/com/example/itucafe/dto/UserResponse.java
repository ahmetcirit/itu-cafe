package com.example.itucafe.dto;

import com.example.itucafe.entity.User;

public record UserResponse(Long id, String username, String displayName, int stars) {

    public static UserResponse from(User user) {
        return new UserResponse(user.getId(), user.getUsername(), user.getDisplayName(), user.getStars());
    }
}
