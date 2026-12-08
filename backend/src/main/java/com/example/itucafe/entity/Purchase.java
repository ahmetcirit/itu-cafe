package com.example.itucafe.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "purchases")
public class Purchase {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "coffee_id")
    private Coffee coffee;

    @Column(nullable = false)
    private BigDecimal price;

    @Column(name = "stars_earned", nullable = false)
    private int starsEarned;

    @Column(name = "purchased_at", nullable = false)
    private LocalDateTime purchasedAt;

    protected Purchase() {
    }

    public Purchase(User user, Coffee coffee, BigDecimal price, int starsEarned, LocalDateTime purchasedAt) {
        this.user = user;
        this.coffee = coffee;
        this.price = price;
        this.starsEarned = starsEarned;
        this.purchasedAt = purchasedAt;
    }

    public Long getId() { return id; }
    public User getUser() { return user; }
    public Coffee getCoffee() { return coffee; }
    public BigDecimal getPrice() { return price; }
    public int getStarsEarned() { return starsEarned; }
    public LocalDateTime getPurchasedAt() { return purchasedAt; }
}
