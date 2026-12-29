# Conformance

> /quest-adopt, adoption, 2026-12-29. Guilds 0.1.57.

## Before
Suite: did not run (38 spec files; `ng test` refuses to start).
Type check: fails, 4 errors. Build: fails.

Measured at commit fa5991d, in a temporary copy, with Node 26.15.1:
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
| 2 | Architecture, "Type checking" | 4 services, 2 tests | Loremaster | backlog |
| 3 | Architecture, "Type checking" | `package.json` | Loremaster | fix now |
| 4 | Architecture, "Type checking" | no CI job | Loremaster | tooling |
| 5 | Architecture, "Separation of concerns" | no tool | Loremaster | tooling |
| 6 | Architecture, "Separation of concerns" | 4 components | Loremaster | backlog |
| 7 | Architecture, "Folder structure" | `src/app/core/` | Loremaster | accept |
| 8 | Data, "Default database" | content in Gists | Loremaster | backlog |
| 9 | Ops/Infra, "Environment strategy" | GitHub Pages | Loremaster | accept |
| 10 | Monitoring, 3 rules (note 10) | GitHub Pages | Loremaster | accept |
| 11 | Ops/Infra, "Deploy platform" | `npm run deploy` | Loremaster | tooling |
| 12 | Code Style, "Tooling" (format) | 39 files | Artificer | tooling |
| 13 | Code Style, "File size" | CSS and HTML files | Artificer | accept |
| 14 | UX/Frontend, accessibility | no template lint | Artificer | tooling |
| 15 | Stack profile, Node version | `package.json` | Artificer | tooling |
| 16 | Security, "Dependencies" | 32 high, 11 critical | Artificer | backlog |
| 17 | Security, "Dependencies" | `npm run deploy` | Artificer | tooling |
| 18 | Testing/QA, "Minimum coverage" | no threshold | Artificer | tooling |
| 19 | Testing/QA, "Default framework" | `karma.conf.js` | Artificer | tooling |
| 20 | Ops/Infra, "CI/CD pipeline" | no workflow | Artificer | tooling |
| 21 | Code Style, "Commits", "Branch naming" | no hooks | Artificer | tooling |
| 22 | Code Style, "Commits" | git history | Artificer | accept |
| 23 | Security, "Secrets" | no secret scan | Artificer | tooling |
| 24 | Ops/Infra, "What blocks a deploy" | `main` | Artificer | tooling |
| 25 | Security, "Input validation" | 4 services | Artificer | backlog |
| 26 | Documentation, "README format" | `README.md` | Warden | fix now |
| 27 | UX/Frontend, accessibility (controls) | note 27 | Warden | backlog |
| 28 | UX/Frontend, accessibility (names) | note 28 | Warden | backlog |
| 29 | UX/Frontend, contrast and tokens | note 29 | Warden | backlog |
| 30 | UX/Frontend, "Accessibility documentation" | `docs/` | Warden | fix now |
| 31 | Security, third-party content | note 31 | Warden | backlog |
| 32 | Testing/QA, "Error and edge cases" | 4 services, 3 components | Warden | backlog |
| 33 | Testing/QA, "Test types by layer" | 18 of 38 spec files | Warden | backlog |
| 34 | Code Style, "No dead code" | note 34 | Warden | backlog |
| 35 | Security, "Dependencies" (necessity) | `package.json`, icons | Warden | backlog |
| 36 | Code Style, "Language" | 2 comments, `docs/approved/` | Warden | backlog; accept |
| 37 | Documentation, accuracy | new docs | Warden | fix now |
| 38 | Security, personal data | git history | Warden | closed |

Rows 1 to 11 were decided by the developer at the Loremaster Checkpoint, and
rows 12 to 25 at Artificer's and 26 to 38 at Warden's, all on 2026-12-29.

### Notes
1. The Brief keeps Angular and GitHub Pages as a constraint, with no
   technical reason recorded. ADR 0001.
2. The services in `src/app/core/services/` import the Gists module, which
   is not in the repository (the 4 errors in "Before"). Covered by
   `content-in-repository`. `image-gallery.service.spec.ts` calls methods
   its service does not have, and `cv-experience.component.spec.ts` fakes
   a promise with a list. Covered by `test-suite-repair`.
   Type errors never go into the violation baseline.
3. There is no type-check script. Adding one needs no new package. It fails
   until row 2 is done.
   Artificer added `npm run typecheck`, as decided in row 3.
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
12. `npm run format:check` fails: 30 TypeScript, 4 HTML, 3 CSS files and 2
    `tsconfig` files. Proposed: one formatting-only commit after
    `clean-clone-build`, when build and tests can show nothing broke. It
    still needs the developer's explicit yes then.
13. ESLint's size rules read only JavaScript and TypeScript. No CSS or HTML
    file is over 300 lines today; the largest is `src/styles.css`, at 298.
14. The template rules need `angular-eslint`, a new package. After
    `clean-clone-build`, in the version that matches Angular 22.
15. No Node version is pinned. The version to pin depends on Angular 22, so
    it is set in the same pull request as `clean-clone-build`.
16. `npm audit`, 2026-12-29: 77 findings (2 low, 32 moderate, 32 high, 11
    critical). In the published packages: 4 high (`@angular/core`, `common`,
    `compiler`, `router`), 4 moderate, 0 critical. `clean-clone-build` is
    expected to clear most of them (not measured). `high` and `critical`
    were sent to the backlog by the developer's explicit choice, and keep
    blocking `/quest-ship`.
17. The deploy command downloads whatever version of `angular-cli-ghpages`
    is current and runs it. To settle with row 11.
18. The tests do not start, so there is no coverage to set a floor from.
    After `clean-clone-build`.
19. Tests run in a fixed order (`random: false`), which can hide shared
    state. Covered by `test-suite-repair`.
20. Install, type check, tests and build cannot pass yet. Lint, the markdown
    size check, a secret scan and the commit and branch checks could run in
    CI today; lint needs an install, so it cannot until `npm ci` works.
    Proposed: one CI pull request, with row 4.
21. A `commit-msg` hook would work today with no package. It needs a git
    setting on each clone, and rejects commit messages that are not
    Conventional Commits. A `pre-push` hook that runs the tests would stop
    every push until `clean-clone-build`.
22. Commits up to and including this adoption mostly do not follow
    the format. History is not rewritten for that; new commits follow it.
23. `gitleaks` is not installed and there is no CI job. A text search of the
    tracked files at adoption found no secret; it is not a full scan;
    Warden's pattern search of the git history found none either.
24. Branch protection on `main` is a repository setting, set by the
    developer by hand once there is a CI job to require. Not checked.
25. The content fetched from the Gists is used without checking its shape or
    the HTTP status. Covered by `content-in-repository`.
26. Done, as are 30 and 37.
27. Keyboard: `site-header`, `projects-page`, `about-gallery`, `project-page`.
28. Home entries, `contact-footer`, `site-header`, `resume-skills`, `about-gallery`, `project-page`.
29. `visual-identity`, `resume-certificates`. Includes reduced motion.
31. `contact-footer` (script), `content-in-repository`, `visual-identity` (fonts).
32. `content-in-repository`, `about-gallery`, `contact-footer`, `home-opening`.
33. `test-suite-repair` (tests that use the network), `content-in-repository`.
34. `home-projects`, `content-in-repository` (unused component and images).
35. `clean-clone-build` (3 packages), `resume-skills` (whole icon library).
36. Comments: `visual-identity`. `docs/approved/` is Portuguese by design (bilingual site).
38. No longer applies: old author addresses were replaced in the history.
