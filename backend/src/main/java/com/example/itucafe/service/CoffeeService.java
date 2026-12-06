package com.example.itucafe.service;

import com.example.itucafe.dto.CoffeeResponse;
import com.example.itucafe.repository.CoffeeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CoffeeService {

    private final CoffeeRepository coffeeRepository;

    public CoffeeService(CoffeeRepository coffeeRepository) {
        this.coffeeRepository = coffeeRepository;
    }

    @Transactional(readOnly = true)
    public List<CoffeeResponse> getMenu() {
        return coffeeRepository.findByActiveTrueOrderByIdAsc().stream()
                .map(CoffeeResponse::from)
                .toList();
    }
}
