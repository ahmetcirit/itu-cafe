# Analysis: free coffee reward

**Status:** not built. This is the business analysis. The technical design is proposed by the
developer (or agent) and approved before coding.

## Goal

Reward regular customers. Students collect stars with every paid coffee and can spend
**10 stars on one free coffee** of their choice.

## Business rules

1. **Earning does not change.** Every paid coffee still earns 1 star.
2. **Redeem.** A user with **at least 10 stars** can choose any active coffee from the menu
   and get it for free.
3. **Cost.** Redeeming takes **exactly 10 stars** from the balance. Extra stars stay:
   13 stars → redeem → 3 stars.
4. **A free coffee earns no star.** Its price is ₺0.00 and it earns 0 stars.
5. **Not enough stars.** With fewer than 10 stars the request is rejected with a clear message,
   for example "You need 10 stars for a free coffee. You have 7."
   Nothing is saved and the balance does not change.
6. **Never negative.** The balance can never go below 0, even if the user clicks twice quickly.
   With 10 stars, two quick redeem requests give exactly one free coffee.
7. **Same checks as a purchase, first.** Unknown user or inactive coffee is rejected the same way as today.
   These checks run before any star is taken, so a rejected request never changes the balance.
8. **History.** A free coffee appears in the order history, clearly marked as a reward,
   showing that it used 10 stars.
9. **Progress.** Below 10 stars, the café page shows how many stars are missing,
   for example "3 more stars to a free coffee". At 10 stars or more, it shows that a free coffee is ready.

## Acceptance criteria

| # | Given | When | Then |
|---|-------|------|------|
| 1 | a user with 10 stars | they redeem a Latte | they get it for ₺0.00, the balance is 0, history shows a reward |
| 2 | a user with 13 stars | they redeem any coffee | the balance is 3 |
| 3 | a user with 9 stars | they try to redeem | it is rejected with a clear message, the balance stays 9, nothing is saved |
| 4 | a user with 10 stars | they redeem, then try again at once | the second request is rejected, the balance is 0 |
| 5 | a user with 10 stars | they redeem an inactive coffee | it is rejected as not found, the balance stays 10 |
| 6 | a user with 0 stars | they buy a paid coffee | they earn 1 star, as before |
| 7 | a user with 7 stars | they open the café page | they see "3 more stars to a free coffee" |
| 8 | a user with 13 stars | they open the café page | they see that a free coffee is ready |

## Out of scope

- Stars that expire
- More than one reward level
- Sign-in security (the app is a demo)

## Open questions for the technical design

- New endpoint, or an option on the existing purchase endpoint?
- How is a reward stored, so history and reports can tell it apart from a paid coffee?
- How do we guarantee rule 6 when two requests arrive at the same time?
