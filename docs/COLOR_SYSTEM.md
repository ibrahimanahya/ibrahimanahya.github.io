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
- **Drawings** (V3-R-21): teal is the payment, page or record being followed. Green appears only when a check passes, red only where something is wrong. Everything else is neutral. A dashed line is what should happen, a solid line is what does. The one exception is the green tick in the QA Lab's "find the defect" screen: it is the defect.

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

### Drawings and case covers (V3-R-21)

| Token | Light | Dark |
|---|---|---|
| `--art-ink` | `#0f172a` | same |
| `--art-paper` | `#ffffff` | same |
| `--art-paper-text` | `#475569` | same |
| `--art-line` | `#94a3b8` | same |
| `--art-paper-soft` | `#e2e8f0` | same |
| `--art-face` | `#1e293b` | same |
| `--art-teal` | `#0f766e` | same |
| `--art-teal-bright` | `#2dd4bf` | same |
| `--art-mint` | `#ccfbf1` | same |
| `--art-passed` | `#15803d` | same |
| `--art-passed-bright` | `#4ade80` | same |
| `--art-failed` | `#b91c1c` | same |
| `--art-failed-soft` | `#fef2f2` | same |
| `--art-failed-bright` | `#f87171` | same |
| `--art-well` | `#334155` | same |
| `--art-should` | `#475569` | `#cbd5e1` |
| `--art-wrong` | `#b91c1c` | `#f87171` |
| `--art-flow` | `#0f766e` | `#5eead4` |
| `--art-link` | `#334155` | `#cbd5e1` |
| `--art-engrave` | `#475569` | `#e2e8f0` |
| `--art-engrave-inner` | `#ffffff` | `#334155` |
| `--art-engrave-due` | `#0f766e` | `#5eead4` |
| `--art-ground` | `rgba(15, 23, 42, 0.26)` | `rgba(0, 0, 0, 0.6)` |
| `--cover-navy` | `#0f172a` | `#1e293b` |
| `--cover-navy-heading` | `#f8fafc` | same |
| `--cover-navy-text` | `#cbd5e1` | same |
| `--cover-mint` | `#ccfbf1` | `#134e4a` |
| `--cover-slate` | `#e2e8f0` | `#1e293b` |
| `--cover-heading` | `#0f172a` | `#f8fafc` |
| `--cover-text` | `#334155` | `#cbd5e1` |
| `--cover-passed` | `#15803d` | `#4ade80` |

`--color-success`, `-error`, `-warning`, `-info`, `-muted` and `-retest` (each with `-soft`) point at passed, failed, blocked, in-progress, not-run and retest.

## Measured contrast

117 pairs in each theme, computed with the WCAG formula. Regenerate: `CONTRAST_TABLE=1 npm test`.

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
| `cover-heading` | `cover-mint` | 4.5 | 15.84 | 9.06 |
| `cover-heading` | `cover-slate` | 4.5 | 14.48 | 13.98 |
| `cover-text` | `cover-mint` | 4.5 | 9.19 | 6.38 |
| `cover-text` | `cover-slate` | 4.5 | 8.40 | 9.85 |
| `cover-navy-heading` | `cover-navy` | 4.5 | 17.06 | 13.98 |
| `cover-navy-heading` | `art-ink` | 4.5 | 17.06 | 17.06 |
| `cover-navy-text` | `cover-navy` | 4.5 | 12.02 | 9.85 |
| `cover-navy-text` | `art-ink` | 4.5 | 12.02 | 12.02 |
| `art-passed-bright` | `cover-navy` | 4.5 | 10.25 | 8.40 |
| `art-passed-bright` | `art-ink` | 4.5 | 10.25 | 10.25 |
| `art-line` | `cover-navy` | 4.5 | 6.96 | 5.71 |
| `art-line` | `art-ink` | 4.5 | 6.96 | 6.96 |
| `color-panel-accent` | `cover-navy` | 4.5 | 9.59 | 7.86 |
| `color-panel-accent` | `art-ink` | 4.5 | 9.59 | 9.59 |
| `art-ink` | `art-teal-bright` | 4.5 | 9.59 | 9.59 |
| `art-ink` | `art-mint` | 4.5 | 15.84 | 15.84 |
| `art-ink` | `art-paper` | 4.5 | 17.85 | 17.85 |
| `art-paper-text` | `art-paper` | 4.5 | 7.58 | 7.58 |
| `art-paper` | `art-passed` | 4.5 | 5.02 | 5.02 |
| `art-paper` | `art-failed` | 4.5 | 6.47 | 6.47 |
| `art-should` | `cover-mint` | 3 | 6.72 | 6.38 |
| `art-should` | `cover-slate` | 3 | 6.15 | 9.85 |
| `art-wrong` | `cover-mint` | 3 | 5.74 | 3.43 |
| `art-wrong` | `cover-slate` | 3 | 5.25 | 5.29 |
| `art-flow` | `cover-mint` | 3 | 4.86 | 6.41 |
| `art-flow` | `cover-slate` | 3 | 4.44 | 9.89 |
| `art-link` | `cover-mint` | 3 | 9.19 | 6.38 |
| `art-link` | `cover-slate` | 3 | 8.40 | 9.85 |
| `cover-passed` | `cover-mint` | 3 | 4.45 | 5.44 |
| `cover-passed` | `cover-slate` | 3 | 4.07 | 8.40 |
| `art-failed-bright` | `cover-navy` | 3 | 6.45 | 5.29 |
| `art-teal-bright` | `cover-navy` | 3 | 9.59 | 7.86 |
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
