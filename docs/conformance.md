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
| 12 | Code Style, "Tooling" (format) | 25 files | Artificer | tooling |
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
| 39 | Code Style, "Branch naming", "Commits" | `claude/`, GitHub reverts | Herald | accept |

The developer decided rows 1 to 11 at the Loremaster Checkpoint, 12 to 25 at
Artificer's and 26 to 38 at Warden's (2026-12-29), and 39 at Herald's of
`ci-checks`, with the names GitHub's Revert button creates added at Sentinel's
(2026-12-30).

### Notes
1. The Brief keeps Angular and GitHub Pages as a constraint, with no
   technical reason recorded. ADR 0001.
2. Done by `content-in-repository`: no service imports the Gists module, and
   the type check passes on a clean clone. `test-suite-repair` had repaired
   the two specs that did not compile.
   Type errors never go into the violation baseline.
3. Artificer added `npm run typecheck`, as decided in row 3.
4. Done by `ci-checks`: CI runs the type check.
5. No tool checks that pure logic does not import from the UI, or that
   there are no circular imports. Reading the imports found no violation.
   A tool would be a new package. `clean-clone-build`, which it waited for, is done.
6. Logic inside components, each covered by the entry that replaces it:
   - `cv-education.component.ts`, certificate order: done by `resume-certificates`
   - `image-gallery.component.ts`, which images to show: done by `about-gallery`
   - `image-slider.component.ts`, next and previous image: `project-page`
   - `homepage-banner.component.ts`, rotation: removed by `home-opening`
7. `src/app/core/` holds pure logic and Angular services
   together. The profile gives each sub-folder its role, so no file needs to
   move (`guilds/stack/build.md`, "Folders"). ADR 0002.
8. Done by `content-in-repository`: the content is in
   `src/app/core/content/`. No database is needed.
9. No preview for each pull request and no staged production. ADR 0001.
10. "Logging", "Metrics" and "Healthcheck": no runtime logs, no metrics and
    no `/api/health`, because the host runs no code. ADR 0001.
11. A deploy is published from a local folder, so it may match no commit.
    Direction: publish from CI, started by hand (`publish-from-github`). ADR 0001.
12. Done by `ci-checks`: the 29 files were formatted in one commit, and CI checks it.
13. ESLint's size rules read only JavaScript and TypeScript. No CSS or HTML
    file is over 300 lines today; the largest is `src/styles.css`, at 229.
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
    is current and runs it. To settle in `publish-from-github`.
18. Done by `ci-checks`: a floor in `karma.conf.js`. It is raised by hand, not rewritten
    by each run as Ops/Infra, "Regression gates", says: `karma-coverage` cannot.
19. Tests ran in a fixed order (`random: false`), which can hide shared
    state. `test-suite-repair` set `random: true` in `karma.conf.js`.
20. Done by `ci-checks`, with rows 4 and 23: `.github/workflows/ci.yml`.
21. CI checks names and messages since `ci-checks`. Left: the local hooks. `commit-msg`
    needs a git setting on each clone; `pre-push` would run the tests.
22. Commits up to and including this adoption mostly do not follow
    the format. History is not rewritten for that; new commits follow it.
23. Done by `ci-checks`: `gitleaks` in CI, over the history.
24. Done by `ci-checks`: since 2026-12-30 a ruleset, set by Renan, blocks a merge into
    `main` until `CI passed` is green. Steps: `guilds/stack/ship.md`.
25. Done by `content-in-repository`: no content is fetched, and the build
    checks each entry against its model.
26. Done, as are 30 and 37.
27. Keyboard: `projects-page`, `project-page`. `site-header` and `about-gallery`:
    done.
28. `project-page`. `resume-skills`, `contact-footer`, `site-header` and
    `about-gallery`: done.
29. Colors, contrast and the fonts' tokens: done by `visual-identity`. Spacing,
    sizes and radii in the current pages: each entry that replaces a page. The
    certificate part: done by `resume-certificates`. Reduced motion: `steady-pages`.
31. The script: done by `contact-footer`. The text font is in the site since
    `visual-identity`; Material Symbols still comes from Google. The content part
    is done by `content-in-repository`.
32. Done: `home-opening`, `contact-footer` and `about-gallery` did their parts.
    `content-in-repository` removed the services' requests and their error handling.
33. `content-in-repository` tests the content through the services.
    `test-suite-repair` took the tests off the network.
34. Done by `unused-files-cleanup` and `home-projects`, which removed the switched-off section.
35. 3 unused packages removed by `clean-clone-build`. Done by `resume-skills`: only the icons
    used are imported from the icon library.
36. Comments: done by `visual-identity`. `docs/approved/` is Portuguese by design (bilingual site).
38. No longer applies: old author addresses were replaced in the history.
