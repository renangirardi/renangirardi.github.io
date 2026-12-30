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
| 8 | Data, "Default database" | site content | Loremaster | backlog |
| 9 | Ops/Infra, "Environment strategy" | GitHub Pages | Loremaster | accept |
| 10 | Monitoring, 3 rules (note 10) | GitHub Pages | Loremaster | accept |
| 11 | Ops/Infra, "Deploy platform" | `npm run deploy` | Loremaster | tooling |
| 12 | Code Style, "Tooling" (format) | 29 files | Artificer | tooling |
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
2. Done by `content-in-repository`: no service imports the Gists module, and
   the type check passes on a clean clone. `test-suite-repair` had repaired
   the two specs that did not compile.
   Type errors never go into the violation baseline.
3. Artificer added `npm run typecheck`, as decided in row 3.
4. The type check runs nowhere automatically. Nothing now stops a CI job
   from passing.
5. No tool checks that pure logic does not import from the UI, or that
   there are no circular imports. Reading the imports found no violation.
   A tool would be a new package. `clean-clone-build`, which it waited for, is done.
6. Logic inside components, each covered by the entry that replaces it:
   - `cv-education.component.ts`, certificate order: done by `resume-certificates`
   - `image-gallery.component.ts`, which images to show: `about-gallery`
   - `image-slider.component.ts`, next and previous image: `project-page`
   - `homepage-banner.component.ts`, rotation: removed by `home-opening`
7. `src/app/core/` holds pure logic, Angular services and a UI directive
   together. The profile gives each sub-folder its role, so no file needs to
   move (`guilds/stack/build.md`, "Folders"). ADR 0002.
8. Done by `content-in-repository`: the content is in
   `src/app/core/content/`. No database is needed.
9. No preview for each pull request and no staged production. ADR 0001.
10. "Logging", "Metrics" and "Healthcheck": no runtime logs, no metrics and
    no `/api/health`, because the host runs no code. ADR 0001.
11. A deploy is published from a local folder, so it may match no commit.
    Direction: publish from CI, started by hand. It comes after row 4's CI.
    ADR 0001.
12. `npm run format:check` fails: 21 TypeScript, 4 HTML, 2 CSS files and 2
    `tsconfig` files (2026-12-30). Proposed: one formatting-only commit, now that
    `clean-clone-build` is done and build and tests can show nothing broke. It
    still needs the developer's explicit yes then.
13. ESLint's size rules read only JavaScript and TypeScript. No CSS or HTML
    file is over 300 lines today; the largest is `src/styles.css`, at 271.
14. The template rules need `angular-eslint`, a new package, in the version
    that matches Angular 22.
15. No Node version was pinned. Done by `clean-clone-build`: `engines.node` in
    `package.json` takes Angular 22's range, and `.nvmrc` holds 26.15.1.
16. `npm audit`, 2026-12-29: 77 findings at adoption, 83 after `test-suite-repair` (3 low,
    36 moderate, 34 high, 10 critical). Published packages, both times: 4 high (`@angular/core`,
    `common`, `compiler`, `router`), 4 moderate. `high`/`critical` were in the
    backlog by choice. After `clean-clone-build` (2026-12-29): 0 findings, published and total,
    with `npm audit fix` run without `--force`.
17. The deploy command downloads whatever version of `angular-cli-ghpages`
    is current and runs it. To settle with row 11.
18. No threshold is set. `test-suite-repair` got the tests running; the
    floor comes later, with CI.
19. Tests ran in a fixed order (`random: false`), which can hide shared
    state. `test-suite-repair` set `random: true` in `karma.conf.js`.
20. Since `content-in-repository`, type check, tests and build pass on a
    clean clone, so CI could run them with install, lint, the markdown size
    check, a secret scan and the commit and branch checks.
    Proposed: one CI pull request, with row 4.
21. A `commit-msg` hook would work today with no package. It needs a git
    setting on each clone, and rejects commit messages that are not
    Conventional Commits. A `pre-push` hook that runs the tests would pass
    on a clean clone.
22. Commits up to and including this adoption mostly do not follow
    the format. History is not rewritten for that; new commits follow it.
23. `gitleaks` is not installed and there is no CI job. A text search of the
    tracked files at adoption found no secret; it is not a full scan;
    Warden's pattern search of the git history found none either.
24. Branch protection on `main` is a repository setting, set by the
    developer by hand once there is a CI job to require. Not checked.
25. Done by `content-in-repository`: no content is fetched, and the build
    checks each entry against its model.
26. Done, as are 30 and 37.
27. Keyboard: `site-header`, `projects-page`, `about-gallery`, `project-page`.
28. `contact-footer`, `site-header`, `about-gallery`, `project-page`. `resume-skills`: done.
29. Colors, contrast and the fonts' tokens: done by `visual-identity`. Spacing,
    sizes and radii in the current pages: each entry that replaces a page. The
    certificate part: done by `resume-certificates`. Reduced motion: `steady-pages`.
31. `contact-footer` (script). The text font is in the site since
    `visual-identity`; Material Symbols still comes from Google. The content part
    is done by `content-in-repository`.
32. `about-gallery`, `contact-footer`; `home-opening` did its part. `content-in-repository`
    removed the services' requests and their error handling.
33. `content-in-repository` tests the content through the services.
    `test-suite-repair` took the tests off the network.
34. Done by `unused-files-cleanup` and `home-projects`, which removed the switched-off section.
35. 3 unused packages removed by `clean-clone-build`. Done by `resume-skills`: only the icons
    used are imported from the icon library.
36. Comments: done by `visual-identity`. `docs/approved/` is Portuguese by design (bilingual site).
38. No longer applies: old author addresses were replaced in the history.
