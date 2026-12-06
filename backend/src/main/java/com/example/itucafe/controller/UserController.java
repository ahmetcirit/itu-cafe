package com.example.itucafe.controller;

import com.example.itucafe.dto.PurchaseHistoryItem;
import com.example.itucafe.dto.UserResponse;
import com.example.itucafe.service.UserService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/{userId}")
    public UserResponse getUser(@PathVariable Long userId) {
        return userService.getUser(userId);
    }

    @GetMapping("/{userId}/purchases")
    public List<PurchaseHistoryItem> getPurchases(@PathVariable Long userId) {
        return userService.getPurchases(userId);
    }
}
