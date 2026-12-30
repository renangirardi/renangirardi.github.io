# Accessibility

Baseline: WCAG AA, as set in the UX/Frontend Guild, "Accessibility baseline
(WCAG AA)" (`guilds/ux-frontend.md`). Tools and known differences in the
code: `guilds/stack/ui.md`.

## Automated audits
None run yet. No route is audited: `/`, `/about`, `/resume`, `/projects`,
the project pages under `/projects/` and `/contact`, nor the same pages under
`/pt`. The old addresses only forward to the English ones.

## Screen-reader and keyboard checks
None done yet.

## Known problems
Found by reading the code, not by a full review. Decisions are in
`docs/conformance.md`; the list is in `guilds/stack/ui.md`, "Where the
current code differs".

| Problem | Row |
|---|---|
| Controls that a keyboard cannot reach or reaches twice | 27 |
| Images and links with no name | 28 |
| Low contrast, loose colors, reduced motion ignored | 29 |
