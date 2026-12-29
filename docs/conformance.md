# Conformance

> /quest-adopt, adoption, 2026-12-29. Guilds 0.1.57.

## Before
Suite: did not run (38 spec files; `ng test` refuses to start).
Type check: fails, 4 errors. Build: fails.

Measured at commit 48480ca, in a temporary copy, with Node 26.15.1:
- `npm ci`: fails with ERESOLVE. `@angular-devkit/build-angular` 21 needs
  `@angular/compiler-cli` 21; the project has 19.
- With `npm ci --legacy-peer-deps` the install completes, and then:
  - `npm run build` and `npm test`: `@angular/build` supports Angular 21,
    found 19.2.25.
  - `tsc --noEmit -p tsconfig.app.json`: 4 x TS2307,
    `../utils/gists/gists` not found. The file is gitignored and is not
    in this clone.
  - `npm run check-code` (ESLint): passes, no findings.
- There is no type-check script and no CI.

## Deviations
| # | Guild rule | Where | Found by | Decision |
|---|---|---|---|---|
