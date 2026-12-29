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
| 1 | Architecture, "Default stack" | Angular, GitHub Pages | Loremaster | accept |
| 2 | Architecture, "Type checking" | 4 services, 1 test | Loremaster | backlog |
| 3 | Architecture, "Type checking" | `package.json` | Loremaster | fix now |
| 4 | Architecture, "Type checking" | no CI job | Loremaster | tooling |
| 5 | Architecture, "Separation of concerns" | no tool | Loremaster | tooling |
| 6 | Architecture, "Separation of concerns" | 4 components | Loremaster | backlog |
| 7 | Architecture, "Folder structure" | `src/app/core/` | Loremaster | accept |
| 8 | Data, "Default database" | content in Gists | Loremaster | backlog |
| 9 | Ops/Infra, "Environment strategy" | GitHub Pages | Loremaster | accept |
| 10 | Monitoring, 3 rules (note 10) | GitHub Pages | Loremaster | accept |
| 11 | Ops/Infra, "Deploy platform" | `npm run deploy` | Loremaster | tooling |

Rows 1 to 11 were decided by the developer at the Loremaster Checkpoint,
2026-12-29.

### Notes
1. The Brief keeps Angular and GitHub Pages as a constraint, with no
   technical reason recorded. ADR 0001.
2. The services in `src/app/core/services/` import the Gists module, which
   is not in the repository (the 4 errors in "Before"). Covered by
   `content-in-repository`. `image-gallery.service.spec.ts` calls methods
   its service does not have (read, not run). Covered by
   `clean-clone-build`. Type errors never go into the violation baseline.
3. There is no type-check script. Adding one needs no new package. It fails
   until row 2 is done.
4. The type check runs nowhere automatically. A CI job can only pass after
   `clean-clone-build` and `content-in-repository`, so it comes after them.
5. No tool checks that pure logic does not import from the UI, or that
   there are no circular imports. Reading the imports found no violation.
   Adding a package before `clean-clone-build` would need the install flag
   that entry removes, so it comes after it.
6. Logic inside components, each covered by the entry that replaces it:
   - `cv-education.component.ts`, certificate order: `resume-certificates`
   - `image-gallery.component.ts`, which images to show: `about-gallery`
   - `image-slider.component.ts`, next and previous image: `project-page`
   - `homepage-banner.component.ts`, slide rotation: `home-opening`
7. `src/app/core/` holds pure logic, Angular services and a UI directive
   together. The profile gives each sub-folder its role, so no file needs to
   move (`guilds/stack/build.md`, "Folders"). ADR 0002.
8. The site's content is kept in GitHub Gists, outside the repository, with
   no recorded reason. Covered by `content-in-repository`. No database is
   needed before or after it.
9. No preview for each pull request and no staged production. ADR 0001.
10. "Logging", "Metrics" and "Healthcheck": no runtime logs, no metrics and
    no `/api/health`, because the host runs no code. ADR 0001.
11. A deploy is published from a local folder, so it may match no commit.
    Direction: publish from CI, started by hand. It comes after row 4's CI.
    ADR 0001.
