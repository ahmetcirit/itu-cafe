# Loyalty rules (current)

The rules the app follows today. When a feature changes a rule, update this file in the same change.

## Users

- A user signs in with a username and password. Wrong details return
  "Invalid username or password" and never say which one was wrong.
- Every user has a star balance. New users start with 0 stars.
- DEMO ONLY: passwords are plain text. Never copy this into a real system.

## Menu

- The menu shows only active coffees, ordered by id.
- An inactive coffee cannot be ordered. It is treated as not found.

## Purchases and stars

- A user orders one coffee at a time and pays the coffee's current price.
- Every paid coffee earns **1 star** (`PurchaseService.STARS_PER_PURCHASE`).
- The purchase stores the price paid and the stars earned at that moment,
  so a later price change does not change the history.
- The star balance and the purchase are saved in one transaction: both happen or neither.
- The purchase time comes from the injected `Clock`, never from `LocalDateTime.now()` without it.

## Order history

- Shows all of a user's purchases, newest first.
- Each row shows the coffee, its photo, the date, the price paid and the stars earned.

## Not built yet

- Free coffee reward at 10 stars. See `rewards-analysis.md`.
