# Program 7 - Change Request Record

**Jira issue:** [TAIL-37](https://dsatm-team-t1unvvpxla.atlassian.net/browse/TAIL-37)

**Title:** Synchronise Tail Town source repository

**Description:** Bring the latest verified API-connected frontend, Express backend, MySQL schema, assets, package files, tests and documentation into the existing GitHub repository.

**Impact:** Updates the tracked baseline and repository structure. Existing `main` must be preserved; the update should be made through a new branch and pull request.

**Risks and controls:**
- Never commit `.env`, credentials or database passwords.
- Exclude `node_modules`, installers, build output and caches.
- Keep `package.json` and `package-lock.json`.
- Run syntax checks and tests before merge.
- Verify relative asset paths and the backend setup instructions.

**Decision:** Pending team review and approval.

| Field | Record |
|---|---|
| Change Control Board decision | Pending |
| Approver(s) | To be recorded by the team |
| Date | To be recorded after the actual review |
| Implementation status | Not started |

Do not record approval or implementation until the team actually performs those steps.
