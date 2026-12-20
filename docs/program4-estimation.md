# Program 4 — Tail Town estimation record

## LOC basis (verified final working copy)

Count rule: count every non-empty source line, including comments; exclude blank lines, package manifests, assets and generated dependencies. The frontend includes the extracted shared cart module `cart-core.js`.

| Component | Non-empty lines |
|---|---:|
| `index.html` | 118 |
| `styles.css` | 562 |
| `app.js` | 291 |
| `cart-core.js` | 38 |
| **Frontend subtotal** | **1009** |
| `backend/server.js` | 194 |
| `database/tail_town_schema.sql` | 136 |
| **Full-stack total** | **1339** |

The earlier uploaded frontend count was 973 non-empty lines. The final prepared working copy has 1009 frontend lines after extracting and testing shared cart logic. This count applies only to the exact files in this bundle.

## Basic COCOMO (organic mode)

KLOC = 1339 / 1,000 = **1.339 KLOC**

Effort: E = 2.4 × (KLOC)^1.05 = 2.4 × (1.339)^1.05 = **3.26 person-months**

Development time: Tdev = 2.5 × (E)^0.38 = 2.5 × (3.26)^0.38 = **3.92 months**

Average staff = E / Tdev = 3.26 / 3.92 = **0.83 persons**

These are model estimates, not actual recorded labour. SQL schema lines are included because the saved Tail Town Program 4 worksheet includes `tail_town_schema.sql` in its LOC scope.

## Story-point planning estimates (proposed, not Planning Poker minutes)

| Jira issue | Story | Points |
|---|---|---:|
| TAIL-6 | Browse pet products | 3 |
| TAIL-7 | Filter products by category | 2 |
| TAIL-8 | Search for products | 3 |
| TAIL-9 | Add products to cart | 5 |
| TAIL-10 | Remove products from cart | 2 |
| TAIL-11 | Update product quantity | 3 |
| TAIL-12 | View cart total cost | 2 |
| TAIL-13 | Proceed to checkout | 5 |
| TAIL-14 | Select payment method | 2 |
| TAIL-15 | Store order details | 5 |
| TAIL-16 | Connect frontend to Node.js backend | 8 |
| TAIL-17 | Store and retrieve product data | 5 |
| TAIL-18 | Store cart and order data | 8 |
| TAIL-19 | Manage application data | 5 |
| TAIL-20 | Test product browsing | 3 |
| TAIL-21 | Test shopping cart | 3 |
| TAIL-22 | Test checkout and orders | 5 |
| TAIL-23 | Test backend and database | 5 |
| **Total** | | **74** |

These are draft complexity estimates now entered in Jira for visibility. The team should confirm them through Planning Poker; they are not evidence that a live Planning Poker session occurred.

## WBS and example schedule

| Phase | Main work | Planning duration |
|---|---|---:|
| Requirements | Gather requirements, prepare SRS, acceptance criteria | 3 days |
| Design | Context/DFD, structure chart, database and UI design | 4 days |
| Frontend | Catalogue, filters, search, cart and checkout UI | 8 days |
| Backend | Express API and MySQL integration | 7 days |
| Integration | Connect UI to API and verify data flow | 3 days |
| Testing | Functional and integration tests | 5 days |
| Deployment | Local configuration and handover | 2 days |

Example dependency: Requirements → Design → (Frontend and Backend in parallel) → Integration → Testing → Deployment. With the parallel coding phase lasting max(8,7)=8 days, example duration = 3+4+8+3+5+2 = **25 days**. This is an illustrative schedule assumption, not a measured historical schedule.

## Sprint evidence

Jira audit: Sprint 1 is closed; Sprint 2 is in Future state and has not started. Do not enter completed Sprint 2 or Sprint 3 velocity/burndown results unless the sprint is actually run. Record committed/completed values from the live report.
