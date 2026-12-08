---
name: write-unit-tests
description: Use when writing or updating backend unit tests with JUnit 5, Mockito and AssertJ, or when asked to test a service or a business rule.
---

# Writing backend unit tests

## Steps

1. Read `specs/testing.md` if it is not already in context.
2. Read the class under test and list its behaviours: the happy path, every rejection, every edge case.
   If an analysis doc exists for the feature (for example `specs/rewards-analysis.md`),
   turn each acceptance criterion into at least one test.
3. Create or open `<ClassName>Test.java` in the same package under `backend/src/test/java`.
4. Set up with `@ExtendWith(MockitoExtension.class)`, `@Mock` repositories, and build the service
   in `@BeforeEach` with a fixed `Clock`.
5. One behaviour per test, named after the behaviour. Arrange, act, assert.
6. For rejections, assert the exception type and message, and `verify(..., never()).save(any())`.
7. Run the whole suite: `cd backend && ./mvnw test`. Show the `Tests run:` line.
8. If a test fails because the production code is wrong, stop and report it. Do not change the test to make it pass.

## Example

```java
@Test
void earnsOneStarPerPurchase() {
    User user = new User(1L, "ahmet", "ahmet123", "Ahmet Cirit", 4);
    Coffee latte = new Coffee(3L, "Latte", "Espresso with steamed milk.", new BigDecimal("70.00"), true);
    when(userRepository.findById(1L)).thenReturn(Optional.of(user));
    when(coffeeRepository.findById(3L)).thenReturn(Optional.of(latte));
    when(purchaseRepository.save(any(Purchase.class))).thenAnswer(inv -> inv.getArgument(0));

    PurchaseResponse response = purchaseService.purchase(new PurchaseRequest(1L, 3L));

    assertThat(response.starsEarned()).isEqualTo(1);
    assertThat(response.totalStars()).isEqualTo(5);
}
```

## Lessons learned

_None yet._
