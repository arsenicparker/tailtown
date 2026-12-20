# Program 7 — SCM Observation

A local Git repository was initialized for the supplied Tail Town working copy because the uploaded source did not contain a `.git` directory. The exercise records an initial commit, a feature branch, a test-first commit, implementation, a non-fast-forward merge, a genuine merge conflict, conflict resolution and an annotated `v1.0` tag.

The graph and commit sequence are in `program7-git-transcript.txt`; the actual command list is in `program7-git-commands.txt`; the conflicted and resolved text is in `program7-merge-conflict-example.txt`. The local demonstration uses TAIL-31 through TAIL-34 as commit-message references only; matching Jira issues have not been created.

**Remote limitation:** the connected GitHub service allowed repository reads but returned HTTP 403 for branch creation, and this runtime could not resolve `github.com` for a direct clone/push. The existing GitHub `main` branch was not changed. This local repo is a practical demonstration workspace, not a clone of the original remote history. Do not force-push it over the existing GitHub history.

A Jira Change Request still needs to be created and approved by the group acting as the change control board. A change-request record template is provided separately.
