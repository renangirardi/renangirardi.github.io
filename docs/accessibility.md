# Accessibility

Baseline: WCAG AA, as set in the UX/Frontend Guild, "Accessibility baseline
(WCAG AA)" (`guilds/ux-frontend.md`). Tools and known differences in the
code: `guilds/stack/ui.md`.

## Automated audits
None run yet. No route is audited: `/`, `/about-me`, `/cv`, `/portfolio`,
the project pages under `/portfolio/portfolio-item/` and `/contact`.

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
