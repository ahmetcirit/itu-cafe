# Backend conventions

Package root: `com.example.itucafe` in `backend/src/main/java`.

## Layers

| Layer | Package | Rule |
|-------|---------|------|
| Controller | `controller` | Thin. Maps HTTP to a service call. No business logic, no repository access. |
| Service | `service` | All business rules live here. Owns the transaction. |
| Repository | `repository` | Spring Data JPA interfaces. Derived query methods first, `@Query` only when needed. |
| Entity | `entity` | JPA mapping of a table. Changes state through methods (`user.addStars(1)`), no public setters. |
| DTO | `dto` | Java `record`s for requests and responses. Never return an entity from a controller. |
| Exception | `exception` | Business exceptions, mapped to HTTP in `GlobalExceptionHandler`. |

## Conventions

- Constructor injection only. No `@Autowired` on fields.
- Request DTOs use Bean Validation (`@NotNull`, `@NotBlank`), and the controller uses `@Valid`.
- Response DTOs have a static `from(entity)` factory when they map one entity.
- Business numbers are named constants in the service, for example `STARS_PER_PURCHASE = 1`.
- Money is `BigDecimal` (`DECIMAL(6,2)` in the database). Never `double`.
- Time comes from the injected `java.time.Clock` bean (`ClockConfig`), so tests can fix it.

## Transactions

- Every service method that writes is `@Transactional`. Read-only methods use `@Transactional(readOnly = true)`.
- Read, check and write in the same transaction. Never check a balance in one transaction and change it in another.
- When a rule must hold under concurrent requests (for example a balance that must not go negative),
  protect it in the database: a conditional `UPDATE ... WHERE stars >= ?`, a pessimistic lock, or optimistic locking.
  Explain the choice in the design proposal.
- No remote calls or long work inside a transaction.

## Errors

All errors return `ErrorResponse` (`{"message": "..."}`) through `GlobalExceptionHandler`.

| Exception | HTTP status | When |
|-----------|-------------|------|
| `NotFoundException` | 404 | User or coffee does not exist, or the coffee is inactive |
| `InvalidCredentialsException` | 401 | Wrong username or password |
| `MethodArgumentNotValidException` | 400 | A required field is missing |

A new business rule violation gets its own exception class and its own mapping
(for example 409 Conflict or 422 Unprocessable Entity). Add it to this table.
Messages are short, written for the end user, and never leak internals.
