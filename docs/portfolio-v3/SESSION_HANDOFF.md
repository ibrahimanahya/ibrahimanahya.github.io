# Session handoff: Portfolio 3.0

Updated 2026-12-18, branch `claude/project-thread-slwcut`. Live: main `4105317` (Portfolio 3.0 first version).

## Where things stand

- Refinement R1–R6 done on the branch (see `refinement/PORTFOLIO_V3_REFINEMENT_PLAN.md`), in a PR to main. Not deployed.
- Deploy only on Ibrahim's word: merge the PR, then dispatch `ci.yml` on main with `deploy=true`.
- Checks: `npx tsc --noEmit`, `npx vitest run` (29), `PW_CHROME_PATH=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome npx playwright test --trace off` (82, axe on 17 pages).
- Styles for the refinement are in `src/design/v3r.css`, loaded last.

## Open items

- GCC / relocation wording (V3-B-09), higher-resolution portrait (V3-B-02), cleanup (V3-B-08), prerendering (V3-B-10).
