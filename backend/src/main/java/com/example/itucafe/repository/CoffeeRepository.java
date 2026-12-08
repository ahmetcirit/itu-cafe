package com.example.itucafe.repository;

import com.example.itucafe.entity.Coffee;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CoffeeRepository extends JpaRepository<Coffee, Long> {

    List<Coffee> findByActiveTrueOrderByIdAsc();
}
