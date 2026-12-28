# Session handoff: Portfolio 3.0

Updated 2026-12-28. The portfolio is accepted and released. What is left is maintenance, not redesign.

## Where things stand

- Live site: main `7ec4f1f`, the merge of release candidate `d6e7b6c` (pull request 14), deployed 2026-12-28. The previous release was `22b7c2c`.
- Status of every finding, checks and limits: `ACCEPTANCE.md`. Decisions: `DECISIONS.md`, last row V3-R-27.
- Settled and not to be reopened: hero artwork, covers, How I test, Case Studies, QA Lab, AI workflow, Contact, navigation.


## Next releases

1. Only on Ibrahim's explicit word: merge the pull request, then run Actions > CI on `main` with "Deploy" ticked. A merge alone does not deploy.
2. Smoke test the live site: home, a case, Lab and Contact in both languages and themes, the phone menu, the hero, the CV download, an unknown address, a redirect, and that the served script matches the build.
3. Record the deployed commit here and in `PROGRESS.md`.

## Checks

- `npm run build`, `npm test` (22), `PW_CHROME_PATH=/opt/pw-browsers/chromium npx playwright test --trace off` (142; axe is part of it). GitHub runs the same on every pull request.

## Open items

See "Outstanding limitations" in `ACCEPTANCE.md` and `BACKLOG.md`.
