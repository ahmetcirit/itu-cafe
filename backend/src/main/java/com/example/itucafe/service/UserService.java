package com.example.itucafe.service;

import com.example.itucafe.dto.PurchaseHistoryItem;
import com.example.itucafe.dto.UserResponse;
import com.example.itucafe.exception.NotFoundException;
import com.example.itucafe.repository.PurchaseRepository;
import com.example.itucafe.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PurchaseRepository purchaseRepository;

    public UserService(UserRepository userRepository, PurchaseRepository purchaseRepository) {
        this.userRepository = userRepository;
        this.purchaseRepository = purchaseRepository;
    }

    @Transactional(readOnly = true)
    public UserResponse getUser(Long userId) {
        return userRepository.findById(userId)
                .map(UserResponse::from)
                .orElseThrow(() -> new NotFoundException("User not found: " + userId));
    }

    @Transactional(readOnly = true)
    public List<PurchaseHistoryItem> getPurchases(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new NotFoundException("User not found: " + userId);
        }
        return purchaseRepository.findByUserIdOrderByPurchasedAtDesc(userId).stream()
                .map(PurchaseHistoryItem::from)
                .toList();
    }
}
