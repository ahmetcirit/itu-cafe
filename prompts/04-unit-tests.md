# 04 · Unit tests

```text
You are a senior Java engineer who cares about meaningful tests.

Context:
The backend API is implemented. AuthService and PurchaseService hold the business logic.

Task:
Write unit tests with JUnit 5, Mockito and AssertJ:
- AuthServiceTest: correct password, wrong password, unknown user.
- PurchaseServiceTest: a purchase earns exactly 1 star and returns the new total,
  an inactive coffee is rejected and nothing is saved, an unknown user is rejected.
- One @SpringBootTest that proves the three tables are created from the DDL scripts.

Constraints:
- Follow Arrange / Act / Assert. One behaviour per test, with a descriptive method name.
- Mock repositories; do not start Spring in the service tests.
- Use a fixed Clock in tests.
- Run ./mvnw test and make sure everything is green before you report back.

Output:
The test classes and the test run summary.
```
