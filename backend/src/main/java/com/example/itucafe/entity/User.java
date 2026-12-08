package com.example.itucafe.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String username;

    /** DEMO ONLY: stored as plain text. */
    @Column(nullable = false)
    private String password;

    @Column(name = "display_name", nullable = false)
    private String displayName;

    @Column(nullable = false)
    private int stars;

    protected User() {
    }

    public User(Long id, String username, String password, String displayName, int stars) {
        this.id = id;
        this.username = username;
        this.password = password;
        this.displayName = displayName;
        this.stars = stars;
    }

    public void addStars(int amount) {
        this.stars += amount;
    }

    public Long getId() { return id; }
    public String getUsername() { return username; }
    public String getPassword() { return password; }
    public String getDisplayName() { return displayName; }
    public int getStars() { return stars; }
}
