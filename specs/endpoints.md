# REST API contract

Base path `/api`. JSON in and out. The frontend calls it through the Vite proxy (`/api` → `localhost:8080`).
Errors always return `{"message": "..."}` with the status from `backend.md`.
When you add or change an endpoint, update this file in the same change.

## POST /api/auth/login

Request `{"username": "ahmet", "password": "ahmet123"}`

| Status | Body |
|--------|------|
| 200 | `{"id": 1, "username": "ahmet", "displayName": "Ahmet Cirit", "stars": 0}` |
| 401 | `{"message": "Invalid username or password"}` |
| 400 | A field is missing or blank |

## GET /api/coffees

Active menu, ordered by id.

| Status | Body |
|--------|------|
| 200 | `[{"id": 1, "name": "Espresso", "description": "...", "price": 45.00, "imageUrl": "/images/coffees/espresso.jpg"}]` |

## GET /api/users/{userId}

| Status | Body |
|--------|------|
| 200 | `{"id": 1, "username": "ahmet", "displayName": "Ahmet Cirit", "stars": 4}` |
| 404 | User not found |

## GET /api/users/{userId}/purchases

Purchase history, newest first.

| Status | Body |
|--------|------|
| 200 | `[{"id": 7, "coffeeName": "Latte", "coffeeImageUrl": "/images/coffees/latte.jpg", "price": 70.00, "starsEarned": 1, "purchasedAt": "2026-12-07T10:00:00"}]` |
| 404 | User not found |

## POST /api/purchases

Buys a coffee and earns stars. Request `{"userId": 1, "coffeeId": 3}`

| Status | Body |
|--------|------|
| 201 | `{"id": 7, "coffeeName": "Latte", "price": 70.00, "starsEarned": 1, "totalStars": 5, "purchasedAt": "2026-12-07T10:00:00"}` |
| 404 | User or coffee not found, or the coffee is inactive |
| 400 | `userId` or `coffeeId` is missing |
