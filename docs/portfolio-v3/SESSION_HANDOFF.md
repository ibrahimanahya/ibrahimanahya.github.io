# Session handoff: Portfolio 3.0

Updated 2026-12-28. The portfolio is in final acceptance. The external review accepted the design; what is left is release and maintenance, not redesign.

## Where things stand

- Live site: `d27f4cd`.
- Release candidate: pull request 13, branch `claude/project-thread-piubfn`. Not merged, not deployed.
- Status of every finding, checks and limits: `ACCEPTANCE.md`. Decisions: `DECISIONS.md`, last row V3-R-25.
- Settled and not to be reopened: hero artwork, covers, How I test, Case Studies, QA Lab, AI workflow, Contact, navigation.

## Release

1. Only on Ibrahim's explicit word: merge pull request 13, then run Actions > CI on `main` with "Deploy" ticked. A merge alone does not deploy.
2. Smoke test the live site: home, a case, Lab and Contact in both languages and themes, the phone menu, the hero, the CV download, an unknown address, a redirect, and that the served script matches the build.
3. Record the deployed commit here and in `PROGRESS.md`.

## Checks

- `npm run build`, `npm test` (22), `PW_CHROME_PATH=/opt/pw-browsers/chromium npx playwright test --trace off` (119; axe is part of it). GitHub runs the same on every pull request.

## Open items

See "Outstanding limitations" in `ACCEPTANCE.md` and `BACKLOG.md`.
