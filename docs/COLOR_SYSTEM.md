# Color system: Navy & Teal

Source of truth: `src/design/tokens.css`. Light is the default; dark applies when `<html data-theme="dark">`.
Other stylesheets use only the tokens; `tests/unit/design-tokens.test.ts` fails on a hardcoded colour or a pair below its WCAG 2.2 AA ratio.

## Rules

- **Accent is the brand** (links, primary actions, selection). It never means "passed". Results use `--status-*`, always with an icon or words.
- **Expected** values have no result colour and sit on a quiet surface with a dashed top line. **What was seen** carries ✓ or ✕. A **confirmed fix** is the green outlined box. A **proposed retest** is purple and dashed, because it has not been done.
- **AI drafts** are quiet and dashed; **my decisions** are solid with the accent outline.
- `--status-not-run` in light is 4.34:1 on `--color-surface-secondary`, so use it as text only on the background, a card or its own tint.
- `--color-border` is decorative. Anything a person can press uses `--color-border-interactive`.
- **Case statuses** (`components/CaseStatus.tsx`): Reported is the in-progress blue, Fixed a green outline, Verified a filled green, Retested: partly fixed the blocked amber, Retest planned or proposed dashed purple. Verified is ready but unused, because no case records a retest that fully passed.
- In the QA Investigation, expected ticks are grey. Only actual results use pass and fail colours.

## Palette

| Token | Light | Dark |
|---|---|---|
| `--color-background` | `#f8fafc` | `#0b1120` |
| `--color-surface` | `#ffffff` | `#111827` |
| `--color-surface-secondary` | `#f1f5f9` | `#1e293b` |
| `--color-band` | `#f1f5f9` | `#0e1524` |
| `--color-heading` | `#0f172a` | `#f8fafc` |
| `--color-text` | `#334155` | `#cbd5e1` |
| `--color-text-secondary` | `#475569` | `#94a3b8` |
| `--color-accent` | `#0f766e` | `#2dd4bf` |
| `--color-accent-hover` | `#115e59` | `#5eead4` |
| `--color-accent-soft` | `#ccfbf1` | `#134e4a` |
| `--color-button-text` | `#ffffff` | `#0b1120` |
| `--color-border` | `#e2e8f0` | `#334155` |
| `--color-border-interactive` | `#64748b` | `#64748b` |
| `--color-focus` | `#0f766e` | `#2dd4bf` |
| `--color-signature` | `#0f172a` | `#64748b` |
| `--color-available` | `#16a34a` | `#4ade80` |
| `--color-shadow` | `rgba(15, 23, 42, 0.14)` | `rgba(2, 6, 23, 0.6)` |
| `--status-passed` | `#15803d` | `#4ade80` |
| `--status-passed-soft` | `#f0fdf4` | `#10291f` |
| `--status-failed` | `#b91c1c` | `#f87171` |
| `--status-failed-soft` | `#fef2f2` | `#2d1a23` |
| `--status-blocked` | `#b45309` | `#fbbf24` |
| `--status-blocked-soft` | `#fffbeb` | `#2b2417` |
| `--status-in-progress` | `#1d4ed8` | `#60a5fa` |
| `--status-in-progress-soft` | `#eff6ff` | `#14233f` |
| `--status-not-run` | `#64748b` | `#94a3b8` |
| `--status-not-run-soft` | `#f8fafc` | `#1e293b` |
| `--status-retest` | `#7e22ce` | `#c084fc` |
| `--status-retest-soft` | `#faf5ff` | `#251b3b` |
| `--color-panel` | `#0f172a` | `#111827` |
| `--color-panel-raised` | `#1e293b` | `#1e293b` |
| `--color-panel-border` | `#334155` | `#334155` |
| `--color-panel-heading` | `#f8fafc` | `#f8fafc` |
| `--color-panel-text` | `#cbd5e1` | `#cbd5e1` |
| `--color-panel-accent` | `#2dd4bf` | `#2dd4bf` |
| `--color-code-background` | `#0f172a` | `#0b1120` |
| `--color-code-border` | `#0f172a` | `#334155` |
| `--color-code-text` | `#e2e8f0` | `#e2e8f0` |
| `--color-code-keyword` | `#c4b5fd` | `#c4b5fd` |
| `--color-code-string` | `#5eead4` | `#5eead4` |
| `--color-code-function` | `#93c5fd` | `#93c5fd` |
| `--color-code-number` | `#fdba74` | `#fdba74` |
| `--color-code-punctuation` | `#94a3b8` | `#94a3b8` |

`--color-success`, `-error`, `-warning`, `-info`, `-muted` and `-retest` (each with `-soft`) point at passed, failed, blocked, in-progress, not-run and retest.

## Measured contrast

91 pairs in each theme, computed with the WCAG formula. Regenerate: `CONTRAST_TABLE=1 npm test`.

| Foreground | Background | Needs | Light | Dark |
|---|---|---|---|---|
| `color-heading` | `color-background` | 4.5 | 17.06 | 18.00 |
| `color-heading` | `color-surface` | 4.5 | 17.85 | 16.96 |
| `color-heading` | `color-surface-secondary` | 4.5 | 16.30 | 13.98 |
| `color-heading` | `color-band` | 4.5 | 16.30 | 17.43 |
| `color-text` | `color-background` | 4.5 | 9.90 | 12.68 |
| `color-text` | `color-surface` | 4.5 | 10.35 | 11.95 |
| `color-text` | `color-surface-secondary` | 4.5 | 9.45 | 9.85 |
| `color-text` | `color-band` | 4.5 | 9.45 | 12.28 |
| `color-text-secondary` | `color-background` | 4.5 | 7.24 | 7.34 |
| `color-text-secondary` | `color-surface` | 4.5 | 7.58 | 6.92 |
| `color-text-secondary` | `color-surface-secondary` | 4.5 | 6.92 | 5.71 |
| `color-text-secondary` | `color-band` | 4.5 | 6.92 | 7.11 |
| `color-accent` | `color-background` | 4.5 | 5.23 | 10.12 |
| `color-accent` | `color-surface` | 4.5 | 5.47 | 9.53 |
| `color-accent` | `color-surface-secondary` | 4.5 | 5.00 | 7.86 |
| `color-accent` | `color-band` | 4.5 | 5.00 | 9.80 |
| `color-accent-hover` | `color-background` | 4.5 | 7.25 | 12.73 |
| `color-accent-hover` | `color-surface` | 4.5 | 7.58 | 11.99 |
| `color-accent-hover` | `color-surface-secondary` | 4.5 | 6.92 | 9.89 |
| `color-accent-hover` | `color-band` | 4.5 | 6.92 | 12.33 |
| `color-heading` | `color-accent-soft` | 4.5 | 15.84 | 9.06 |
| `color-text` | `color-accent-soft` | 4.5 | 9.19 | 6.38 |
| `color-accent` | `color-accent-soft` | 4.5 | 4.86 | 5.09 |
| `color-button-text` | `color-accent` | 4.5 | 5.47 | 10.12 |
| `color-button-text` | `color-accent-hover` | 4.5 | 7.58 | 12.73 |
| `color-button-text` | `status-failed` | 4.5 | 6.47 | 6.81 |
| `status-passed` | `color-background` | 4.5 | 4.79 | 10.81 |
| `status-passed` | `color-surface` | 4.5 | 5.02 | 10.18 |
| `status-failed` | `color-background` | 4.5 | 6.18 | 6.81 |
| `status-failed` | `color-surface` | 4.5 | 6.47 | 6.41 |
| `status-blocked` | `color-background` | 4.5 | 4.80 | 11.28 |
| `status-blocked` | `color-surface` | 4.5 | 5.02 | 10.63 |
| `status-in-progress` | `color-background` | 4.5 | 6.41 | 7.41 |
| `status-in-progress` | `color-surface` | 4.5 | 6.70 | 6.98 |
| `status-not-run` | `color-background` | 4.5 | 4.55 | 7.34 |
| `status-not-run` | `color-surface` | 4.5 | 4.76 | 6.92 |
| `status-retest` | `color-background` | 4.5 | 6.67 | 7.13 |
| `status-retest` | `color-surface` | 4.5 | 6.98 | 6.71 |
| `status-passed` | `color-surface-secondary` | 4.5 | 4.58 | 8.40 |
| `status-passed` | `color-band` | 4.5 | 4.58 | 10.47 |
| `status-failed` | `color-surface-secondary` | 4.5 | 5.91 | 5.29 |
| `status-failed` | `color-band` | 4.5 | 5.91 | 6.59 |
| `status-blocked` | `color-surface-secondary` | 4.5 | 4.58 | 8.76 |
| `status-blocked` | `color-band` | 4.5 | 4.58 | 10.93 |
| `status-in-progress` | `color-surface-secondary` | 4.5 | 6.12 | 5.75 |
| `status-in-progress` | `color-band` | 4.5 | 6.12 | 7.17 |
| `status-retest` | `color-surface-secondary` | 4.5 | 6.37 | 5.54 |
| `status-retest` | `color-band` | 4.5 | 6.37 | 6.90 |
| `color-heading` | `status-passed-soft` | 4.5 | 17.05 | 14.77 |
| `color-text` | `status-passed-soft` | 4.5 | 9.89 | 10.41 |
| `status-passed` | `status-passed-soft` | 4.5 | 4.79 | 8.87 |
| `color-heading` | `status-failed-soft` | 4.5 | 16.32 | 15.64 |
| `color-text` | `status-failed-soft` | 4.5 | 9.47 | 11.02 |
| `status-failed` | `status-failed-soft` | 4.5 | 5.91 | 5.91 |
| `color-heading` | `status-blocked-soft` | 4.5 | 17.22 | 14.68 |
| `color-text` | `status-blocked-soft` | 4.5 | 9.99 | 10.34 |
| `status-blocked` | `status-blocked-soft` | 4.5 | 4.84 | 9.20 |
| `color-heading` | `status-in-progress-soft` | 4.5 | 16.40 | 14.96 |
| `color-text` | `status-in-progress-soft` | 4.5 | 9.51 | 10.54 |
| `status-in-progress` | `status-in-progress-soft` | 4.5 | 6.16 | 6.16 |
| `color-heading` | `status-not-run-soft` | 4.5 | 17.06 | 13.98 |
| `color-text` | `status-not-run-soft` | 4.5 | 9.90 | 9.85 |
| `status-not-run` | `status-not-run-soft` | 4.5 | 4.55 | 5.71 |
| `color-heading` | `status-retest-soft` | 4.5 | 16.64 | 15.46 |
| `color-text` | `status-retest-soft` | 4.5 | 9.65 | 10.89 |
| `status-retest` | `status-retest-soft` | 4.5 | 6.51 | 6.12 |
| `color-panel-heading` | `color-panel` | 4.5 | 17.06 | 16.96 |
| `color-panel-heading` | `color-panel-raised` | 4.5 | 13.98 | 13.98 |
| `color-panel-text` | `color-panel` | 4.5 | 12.02 | 11.95 |
| `color-panel-text` | `color-panel-raised` | 4.5 | 9.85 | 9.85 |
| `color-panel-accent` | `color-panel` | 4.5 | 9.59 | 9.53 |
| `color-panel-accent` | `color-panel-raised` | 4.5 | 7.86 | 7.86 |
| `color-code-text` | `color-code-background` | 4.5 | 14.48 | 15.27 |
| `color-code-keyword` | `color-code-background` | 4.5 | 9.67 | 10.20 |
| `color-code-string` | `color-code-background` | 4.5 | 12.07 | 12.73 |
| `color-code-function` | `color-code-background` | 4.5 | 9.90 | 10.44 |
| `color-code-number` | `color-code-background` | 4.5 | 10.59 | 11.17 |
| `color-code-punctuation` | `color-code-background` | 4.5 | 6.96 | 7.34 |
| `color-border-interactive` | `color-background` | 3 | 4.55 | 3.96 |
| `color-border-interactive` | `color-surface` | 3 | 4.76 | 3.73 |
| `color-border-interactive` | `color-surface-secondary` | 3 | 4.34 | 3.07 |
| `color-border-interactive` | `color-band` | 3 | 4.34 | 3.83 |
| `color-focus` | `color-background` | 3 | 5.23 | 10.12 |
| `color-focus` | `color-surface` | 3 | 5.47 | 9.53 |
| `color-focus` | `color-surface-secondary` | 3 | 5.00 | 7.86 |
| `color-focus` | `color-band` | 3 | 5.00 | 9.80 |
| `color-available` | `color-background` | 3 | 3.15 | 10.81 |
| `color-available` | `color-surface` | 3 | 3.30 | 10.18 |
| `color-available` | `color-surface-secondary` | 3 | 3.01 | 8.40 |
| `color-available` | `color-band` | 3 | 3.01 | 10.47 |
| `color-signature` | `color-background` | 3 | 17.06 | 3.96 |
