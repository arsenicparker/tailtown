# Tail Town - SEAM Practical Examination Checklist

## Jira project
- Project: Tail Town (`TAIL`)
- Board: TAIL board (ID 69)
- URL: https://dsatm-team-t1unvvpxla.atlassian.net/jira/software/projects/TAIL/boards/69

## Program-by-program screens

1. **Program 1 - Scrum setup:** show TAIL-1..TAIL-5 Epics, Stories TAIL-6..TAIL-23, Sprint 1 (ID 36) and its Sprint Report/Burndown if available. Sprint 1 is Closed; Jira reports 18/18 Done.
2. **Program 2 - SRS:** open `docs/program2-srs/SRS_Tail_Town_IEEE.pdf`; show requirement Stories, NFR Tasks TAIL-26..TAIL-29 and Sprint 2 (ID 69). Sprint 2 is Future/unstarted. Have actual user responses ready if gathered.
3. **Program 3 - design:** show TAIL-38..TAIL-41 and their links to requirement Stories. Open `docs/Program3_TailTown_Design_Pack.pdf` and editable sources under `docs/program3-design-pack/`.
4. **Program 4 - project management:** open `docs/Program4_TailTown_Project_Management_Evidence.pdf`; show TAIL-42, the WBS, COCOMO, Activity Network and Timeline view. Epic dates are planning/reference dates. Sprint 3 remains Future/unstarted; do not claim sprint results.
5. **Program 5 - Kanban/Lean:** open the Bitrix24 Tail Town - Kanban Maintenance board. Show five columns, WIP policy and the separate CFD/Control Chart. State that both charts use simulated data and are not native Bitrix24 BI Builder reports.
6. **Program 6 - XP:** show TAIL-43 and Stories TAIL-45..TAIL-47 in Sprint 3, open `docs/Program6_TailTown_XP_Evidence.pdf`, and run `npm test` to show seven passing cart-core tests. Pair-programming evidence requires a real team session.
7. **Program 7 - SCM:** show TAIL-44 and Change Request TAIL-37. In this folder run `git log --oneline --graph --decorate --all` and `git tag -n`. This is a local Git demo repository and was not pushed to the existing GitHub remote.

## Commands (from the extracted project folder)

```bash
npm install
npm test
node --check app.js
node --check cart-core.js
node --check backend/server.js
git status --short --branch
git log --oneline --graph --decorate --all
git tag -n
```

## Factual boundaries
- Sprint 1 is closed; Sprint 2 and Sprint 3 are future/unstarted.
- Story Point values are draft estimates, not a claimed Planning Poker session.
- Program 2 interviews must be genuine if presented as interviews.
- Program 5 CFD/Control Chart use simulated data.
- Program 6 pairing log needs real participants and times.
- Program 7 TAIL-37 is pending change-control approval.
- Local Git demonstration is not connected to the existing GitHub repository. `main` was not changed.
- No live MySQL integration test was run in this environment.
