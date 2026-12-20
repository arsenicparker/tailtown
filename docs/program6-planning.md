# Program 6 — XP iteration plan (Tail Town cart feature)

The lab guide asks for at least three user stories, story-point estimates, a prioritised iteration, sub-tasks, pair-programming log, TDD Red/Green/Refactor, refactoring, continuous integration, a small release, sprint review and retrospective.

| Story | Priority | Suggested points | Acceptance criteria |
|---|---|---:|---|
| Add a product to cart | High | 3 | First add creates quantity 1; repeat add increments quantity; cart count updates. |
| Change or remove cart quantity | High | 2 | Plus/minus changes quantity; reaching zero removes the item. |
| Calculate cart totals | Medium | 2 | Subtotal is price × quantity; delivery fee is ₹40 only for a non-empty cart. |

The automated test suite tests the actual `cart-core.js` helper imported by the browser app. The team must still perform and record the real Driver/Navigator session, role swaps, product-owner prioritisation, sprint review and retrospective.
