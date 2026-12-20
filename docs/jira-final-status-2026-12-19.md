# Tail Town SEAM - Live Jira Status Audit
Date checked: 19 December 2026
Project: Tail Town (`TAIL`)
Board: TAIL board (ID 69)

## Live Jira inventory

| Category | Keys | Count | Notes |
|---|---|---:|---|
| Epics | TAIL-1 to TAIL-5 | 5 | Product Browsing, Shopping Cart, Checkout & Orders, Backend & Database, Testing & Quality |
| Original feature Stories | TAIL-6 to TAIL-23 | 18 | All marked Done; draft estimates total 74 points |
| Contact form Story | TAIL-25 | 1 | To Do |
| NFR Tasks | TAIL-26 to TAIL-29 | 4 | Label `NFR`; To Do |
| Program 7 Change Request | TAIL-37 | 1 | To Do; pending review and approval |
| Program 3 design tasks | TAIL-38 to TAIL-41 | 4 | To Do; assigned; 10 draft points total; linked to requirement Stories |
| Program 4 planning task | TAIL-42 | 1 | To Do; assigned; 3 draft points |
| Program 6 XP task | TAIL-43 | 1 | To Do; assigned; 5 draft points |
| Program 7 SCM task | TAIL-44 | 1 | To Do; assigned; 3 draft points; linked to TAIL-23 and TAIL-37 |
| Program 6 XP iteration Stories | TAIL-45 to TAIL-47 | 3 | To Do; assigned; 7 draft points total; in Sprint 3 |

Total live issues: 39 (including 5 Epics). TAIL-24 is absent.

## Sprint status

| Sprint | ID | State | Issue count | Completion | Notes |
|---|---:|---|---:|---:|---|
| TAIL Sprint 1 | 36 | Closed | 18 | 18/18 Done | Jira completeDate 15 Oct 2026; planned dates 2-16 Sep 2026 |
| TAIL Sprint 2 | 69 | Future | 5 | 0/5 Done | TAIL-25 to TAIL-29; not started |
| TAIL Sprint 3 - Design and XP Preparation | 103 | Future | 9 | 0/9 Done | TAIL-38 to TAIL-43 plus TAIL-45 to TAIL-47; 21 Dec 2026 to 4 Jan 2027; not started |

Sprint 3 estimates currently sum to 25 points (18 points across TAIL-38..TAIL-43 and 7 points across TAIL-45..TAIL-47). These are draft plan values, not completed velocity.

## Epic Timeline dates

The following start and due dates were saved for Timeline visibility. They are planning/reference dates, not proof of actual work duration:
- TAIL-1 Product Browsing: 2-16 Sep 2026.
- TAIL-2 Shopping Cart: 2-16 Sep 2026.
- TAIL-3 Checkout & Orders: 21-28 Dec 2026.
- TAIL-4 Backend & Database: 21 Dec 2026-4 Jan 2027.
- TAIL-5 Testing & Quality: 28 Dec 2026-4 Jan 2027.

## Program 3 traceability links

- TAIL-38 (Context Diagram and Level 1 DFD) relates to TAIL-6, TAIL-8, TAIL-9, TAIL-13 and TAIL-16.
- TAIL-39 (Structure Chart, Cohesion and Coupling) relates to TAIL-6, TAIL-9, TAIL-16 and TAIL-17.
- TAIL-40 (Database Design and UI Wireframe) relates to TAIL-16, TAIL-17 and TAIL-18.
- TAIL-41 (Pseudocode for Two Modules) relates to TAIL-9, TAIL-11, TAIL-13 and TAIL-15.

## Program 6 XP iteration

- TAIL-43 is the XP iteration parent task.
- TAIL-45 Add a product to the shopping cart: 3 points.
- TAIL-46 Update and remove cart quantities: 2 points.
- TAIL-47 Calculate cart subtotal and delivery total: 2 points.
- All three Stories are assigned, are children of the Shopping Cart Epic TAIL-2, are related to the XP iteration task TAIL-43, are placed in Sprint 3 and remain To Do.
- The local TDD tests cover cart-core operations. Pair programming, Sprint Review and Retrospective still require real team participation.

## Program 7 Change Request

- TAIL-37 records the proposed synchronisation of the updated Tail Town source to the existing GitHub repository.
- The issue links to TAIL-44 and to https://github.com/arsenicparker/tailtown.
- State: To Do / pending team review and approval. No approval or remote implementation is claimed.

## Current LOC and Basic COCOMO (supplied-code working copy)

Counting rule: non-empty source lines including comments; excludes blank lines, package manifests, image assets, dependency folders and CI YAML.

| File | Non-empty LOC |
|---|---:|
| `index.html` | 118 |
| `styles.css` | 562 |
| `app.js` | 291 |
| `cart-core.js` | 38 |
| Frontend total | 1,009 |
| `backend/server.js` | 194 |
| `database/tail_town_schema.sql` | 136 |
| Backend + SQL total | 330 |
| Full-stack total | 1,339 |

KLOC = 1.339. Basic COCOMO organic model:
- Effort = 2.4 x 1.339^1.05 = 3.26 person-months.
- Development time = 2.5 x 3.26085^0.38 = 3.92 months.
- Average staff = 3.26085 / 3.91747 = 0.83 persons.

These are model estimates, not actual measured labour.

## Local verification

- `node --check app.js` - passed.
- `node --check cart-core.js` - passed.
- `node --check backend/server.js` - passed.
- `npm test` - 7 passed, 0 failed.
- Local Git demonstration includes feature branches, commits, merges, a deliberately produced and resolved merge conflict, and tags `v1.0` and `v1.1-cart-reset`.
- Local Git commit subjects TAIL-31 to TAIL-34 are demonstration labels only; they are not Jira issues. Jira issues TAIL-37 to TAIL-47 are separate actual Jira items.

## Remaining limitations

1. Program 2: the manual asks for at least three real user interviews/questionnaire responses. No verified evidence of three actual respondents is available.
2. Program 4: Planning Poker estimates need genuine team agreement if queried. Sprint 3 has not started; no velocity/burndown results are claimed.
3. Program 6: driver/navigator pairing, role switches, Sprint Review and Retrospective require real team participation.
4. Program 7: TAIL-37 is pending change-control review and approval; no approval or implementation is claimed.
5. GitHub: branch creation returned HTTP 403. The existing `main` was not modified; included Git history is local only and has no remote configured.
6. Jira attachments: Atlassian generated one-time upload commands, but the upload host did not resolve from this environment. PDFs are included locally; no Jira attachment upload is claimed.
7. Live MySQL integration: not tested here because a configured database service and credentials were unavailable.
