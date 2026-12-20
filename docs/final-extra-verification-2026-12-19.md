# Final supplementary verification — 19 December 2026

## Additional automated checks

In addition to the seven cart unit tests, three static SQL-schema checks were added and run:

1. Confirms the five expected tables are declared: `products`, `customers`, `orders`, `order_items`, and `contact_messages`.
2. Confirms `orders.customer_id` references `customers.id`.
3. Confirms `order_items.order_id` references `orders.id` and `order_items.product_id` references `products.id`.

Result: **10 automated tests passed, 0 failed**.

These are static source checks. They do **not** prove that the schema executes successfully in a running MySQL server or that the API successfully reads/writes a live database. No MySQL client/server was available in the working environment.

## Rechecked Git demonstration repository

The local repository contains the main demonstration history, feature branch merges, the intentionally created and resolved merge conflict, and tags `v1.0`, `v1.1-cart-reset`, and `v1.2-exam-tracking`. It remains local and has no remote configured. The existing GitHub repository was not changed because the GitHub integration returned HTTP 403 for branch creation.

## Rechecked Atlassian attachment upload

The attachment upload was retried. The generated upload command still failed because `mcp.atlassian.com` could not be resolved from the available runtime. The evidence PDFs remain in this package and Jira comments point to their local paths; they are not Jira attachments.

## Final live Jira structure

- Existing Jira project: `TAIL`.
- Five Epics and 18 original Stories; those 18 Stories are Done in Jira.
- Sprint 1: Closed, 18/18 Done.
- Sprint 2: Future, 5 requirement issues, 0/5 Done.
- Sprint 3: Future, 9 planned issues, 25 planned points, 0/9 Done.
- New Jira work items: TAIL-37 to TAIL-47.
- Added Program 3 design-to-requirement links and Program 6 XP iteration Stories TAIL-45, TAIL-46 and TAIL-47.
- TAIL-37 is the Change Request and remains pending team review/approval.

## Items no assistant or software tool can truthfully complete in place of the team

1. Program 2: conduct/record actual responses from three real users.
2. Program 4: run Sprint 3, record completed points, velocity/burndown and compare against actual team effort. Planning estimates are not actual sprint outcomes.
3. Program 6: two people must perform the Driver/Navigator session, switch roles, and record the real names/times; the team must conduct review/retrospective.
4. Program 7: the project team/change-control group must approve or reject TAIL-37 before implementation.
5. Live integration: execute the SQL in MySQL and exercise actual API read/write calls if the examiner asks for database integration proof.

No interview, pair-programming session, approval, sprint completion, database integration run or GitHub publication is fabricated in this package.
