package com.example.rasoi.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/**
 * Represents a booking for a cooking class made by a user.
 */
@Entity
public class Booking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String email;
    private int numberOfPeople;
    private String message;
    private LocalDateTime createdAt;

    @ManyToOne
    @JoinColumn(name = "class_id")
    private CookingClass cookingClass;

    public Booking() {
        this.createdAt = LocalDateTime.now();
    }

    // getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public int getNumberOfPeople() { return numberOfPeople; }
    public void setNumberOfPeople(int numberOfPeople) { this.numberOfPeople = numberOfPeople; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public CookingClass getCookingClass() { return cookingClass; }
    public void setCookingClass(CookingClass cookingClass) { this.cookingClass = cookingClass; }
}