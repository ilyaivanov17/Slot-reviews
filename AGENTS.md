# Instructions for AI contributors

Before doing **any** work in this repository:

1. Read `docs/PROJECT_PLAYBOOK.md` in full.
2. Read `docs/PROJECT_STATUS.md` in full.
3. Check the live state of the relevant GitHub issues, pull requests, checks, deployments, and public pages. The status ledger is a starting point, not a substitute for verification.
4. Follow the playbook's safety, evidence, bilingual, testing, and release rules.
5. Work on a dedicated branch. Never push project changes directly to `main`.
6. Update `docs/PROJECT_STATUS.md` in the same change whenever a task changes status, a blocker is discovered/removed, a release occurs, or the next priority changes.
7. At the end of a work session, record what changed, what was actually verified, what was not verified, and the next concrete action.

## Development environment

Use GitHub Codespaces as the primary development environment whenever a Codespaces session/terminal is available. Run repository commands in that Codespace terminal, inspect diffs there, and commit/push the feature branch from there. Do not claim to have used Codespaces unless a real Codespaces terminal session was available and used.

If Codespaces is unavailable to the agent, state that limitation and use the safest available GitHub repository tools only as a clearly disclosed fallback. Do not pretend remote file edits are equivalent to running a local build or test suite.

## Release gate

Never merge or deploy to Production merely because code has been written. Require the validation and approval sequence in `docs/PROJECT_PLAYBOOK.md`. A previous general instruction to release suitable work does not override a missing Preview, failed checks, or an explicit stop/blocker.
