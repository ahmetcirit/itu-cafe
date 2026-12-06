# Testing

Backend tests live in `backend/src/test/java`, in the same package as the class under test.
Run them with `cd backend && ./mvnw test` (Windows: `.\mvnw.cmd test`).

## Unit tests (services)

- JUnit 5 + Mockito (`@ExtendWith(MockitoExtension.class)`) + AssertJ (`assertThat`).
- Mock the repositories. Build the service in `@BeforeEach` with a fixed `Clock`:
  `Clock.fixed(Instant.parse("2026-12-07T10:00:00Z"), ZoneId.of("UTC"))`.
- One behaviour per test. Name the method after the behaviour: `earnsOneStarPerPurchase`, `rejectsInactiveCoffee`.
- Arrange, act, assert, separated by a blank line.
- Cover the happy path, every rejection, and the edge cases from the analysis doc
  (for example exactly at a limit, one below it).
- When a request is rejected, also check that nothing was saved: `verify(repository, never()).save(any())`.
- Money: `isEqualByComparingTo("70.00")`, never `isEqualTo` on `BigDecimal`.
- Use the demo names (`ahmet`, `Ahmet Cirit`) and real menu items (`Latte`) so tests read like the business.

## Context test

`ItuCafeApplicationTests` starts Spring and runs every SQL script. It catches broken scripts and wiring.

## Before you say "done"

- Run the whole suite, not one test.
- Show the summary line (`Tests run: N, Failures: 0, Errors: 0`).
- A failing test is never deleted or weakened to make it pass. Fix the code, or explain why the test is wrong.
