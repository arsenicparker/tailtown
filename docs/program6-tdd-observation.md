# Program 6 — TDD Observation (actual working-copy run)

**Feature:** Tail Town shopping-cart quantity and total calculations.

- **RED:** The initial six cart tests were committed before `cart-core.js` existed. The test command failed with `MODULE_NOT_FOUND: ../cart-core`. The captured terminal output is in `program6-tdd-red-output.txt`.
- **GREEN:** Implemented `cart-core.js`, loaded it before `app.js`, and changed the browser app to use the tested helpers for add, quantity change, cart count and totals. The subsequent `npm test` run passed all six tests. A second, distinct TDD cycle was also performed for clearing the cart after order placement: the new test first failed because `clearCart` did not exist, then passed after the helper was implemented and wired into `app.js`; the suite now contains seven passing tests. The captured output is in `program6-tdd-green-output.txt`. The second cycle outputs are `program6-tdd-cycle2-red-output.txt` and `program6-tdd-cycle2-green-output.txt`.
- **REFACTOR:** Extracted cart calculations into one reusable module. This removes duplicated cart arithmetic and lets the same code be used in the browser and unit tests.

This verifies the automated cart logic in the uploaded working copy. It does not prove full browser-to-MySQL end-to-end testing. Pair-programming names, roles and 15-minute switches must be filled from a real team session using `program6-pair-programming-log-template.md`.
