# Clean clone build: Angular 22

## Context
The Quest Brief's criterion 5 asks for install, build and tests that work from a clean clone. This
is the second of three steps to it: `test-suite-repair` gave a green suite on Angular 19, and this
feature moves the project to Angular 22 without changing what a visitor sees.

## Scope
Six steps, in this order. Each one is checked (criterion 2) before the next starts.

| Step | Content | TypeScript |
|---|---|---|
| 0. Baseline | Page baseline, taken before any change; new test (criterion 4) | ~5.8 |
| 1. Angular 20 | Framework and tools to 20; the package and code changes below | ~5.8 |
| 2. Angular 21 | Framework and tools to 21 | ~5.9 |
| 3. Angular 22 | Framework and tools to 22; `engines` and `.nvmrc` | ~6.0 |
| 4. New builder | `@angular/build` replaces `@angular-devkit/build-angular` | ~6.0 |
| 5. Closing | Audit, Dependabot, documents | ~6.0 |

- **Step 1, packages.** Remove `@angular/animations`, `@angular/forms` and
  `@angular/platform-browser-dynamic`; `src/testing/test-main.ts`, the only file that imports the
  last one, changes with it. `karma-coverage` goes to `~2.2`.
- **Step 1, code.** Drop the unused `['$event']` in `portfolio.component.ts` (line 44) and
  `image-gallery.component.ts` (line 27). Add `scrollMargin` to the fake in
  `fade-in.directive.spec.ts`.
- **Step 3, Node.** `engines.node` is `^22.22.3 || ^24.15.0 || >=26`; `.nvmrc` holds `26.15.1`.
- **Step 5, documents.** Remove the `ignore` block of `.github/dependabot.yml` and its comment.
  Update what became outdated in `guilds/stack/` (`build.md`, `test.md`, `ship.md`),
  `docs/architecture.md`, `docs/conformance.md` (rows 15, 16, 35) and `README.md`. No Guild rule
  changes.

### What may change in `src/`
Outside specs and `src/testing/`, only the two `['$event']` edits, and edits that a major version
**requires**: without the edit, the build, the type check, a test or the page comparison fails, or
the site stops using `zone.js` or eager change detection. Each such edit is listed at the
Checkpoint with its step, file and reason. A migration by `ng update` is not a reason by itself: an
edit that fails this test is undone.

### The page comparison
A script drives Chrome headless over two production builds: commit `50a5b1b`, and the current step.
- **Data.** The script answers the five content addresses with invented data: 12 gallery images,
  two projects, two jobs, two degrees and three certificates, using images from `public/`. It
  blocks and lists requests to any other host. No real Gist is contacted, even if the real
  `gists.ts` is in place.
- **Pages.** `/`, `/about-me`, `/cv`, `/portfolio`, one project page and `/contact`, each at widths
  1440, 900 and 375. The local server answers inner addresses with `index.html`.
- **Actions.** Follow a header link; open the mobile menu; sort the certificates by name; hover a
  project and open it; go to the slider's next image; enlarge a gallery image and press Escape.
- **Compared**, for each page and after each action: address, title, visible text, elements and
  their attributes, console errors, and a full-page screenshot. The clock is fixed and animations
  are stopped. Only these are ignored: attributes and comments Angular generates (`_ngcontent-*`,
  `_nghost-*`, `ng-version`, `ng-reflect-*`), and hashes in file names.
- **One accepted difference.** From 22.2 on, the build switches the global stylesheet on with a small
  inline script and `data-beasties-media`, instead of the link's `onload`. Only that attribute, that
  `onload` and that exact script may differ, and the link must still end with `media="all"`.
- **Self-check.** Two runs over the `50a5b1b` build must show no difference before it is used.

The script, data and images it produces stay in a temporary folder outside the repository until
the feature closes, so that Sentinel and Warden can repeat it. It needs no new package.

### The local placeholder
The procedure in `docs/features/test-suite-repair.md`, "The local placeholder", still applies.

## Out of scope
- Replacing the Gists, so that a clean clone builds; checks on real content:
  `content-in-repository`.
- Optional migrations: `@if`/`@for` templates, signals, zoneless, OnPush, `inject()`, lazy routes,
  another test runner, `zone.js` 0.16.
- Updating packages that no step needs, and the size of `simple-icons` (`resume-skills`).
- Formatting (row 12), `angular-eslint` (row 14), coverage threshold (row 18), CI, and deploying.
- Fixing defects the site already has. They are reported at the Checkpoint.

## Acceptance criteria
1. **Versions and install.** `npm ci` succeeds with no flags, no `.npmrc` and no `overrides`. All
   `@angular/*` packages are on major 22, TypeScript is `~6.0`, and `zone.js` stays `~0.15`. The
   three removed packages are not in `package.json` or imported. Either `@angular/build` is the only
   builder package, or the fallback below was used and its reason is in `guilds/stack/build.md`.
2. **Green, separable steps.** At the end of each step, with the placeholder, these exit with 0:
   `npm ci`, `npm run typecheck`, `npm run check-code`, `npm run build` and the full test suite. The
   page comparison shows no difference after each of steps 1 to 4. Each step has its own patch, and
   the patches applied in order to the starting commit give exactly the final files.
3. **Same tests.** All 38 existing spec files run in every step, none skipped or focused, with the
   network guard on. No existing assertion changes. At the end, the suite passes three times in a
   row with different seeds, and `npm run test:coverage` prints its totals.
4. **The application's own `zone.js` setting.** A new test starts `AppComponent` with the real
   `appConfig`, opens `/cv`, lets the page settle, and only then answers the faked requests. A job
   from the data shows with no `detectChanges()` call. On Angular 22, removing
   `provideZoneChangeDetection` from `app.config.ts` makes this test fail (tried once, then undone).
5. **The site is the same.** The page comparison shows no difference between `50a5b1b` and the final
   build. The build still goes to `dist/angular-site/browser`, under the unchanged 6 MB limit.
   `npm start` serves the home page. `strict` and `strictTemplates` stay on.
6. **Audit and updates.** `npm audit --omit=dev` reports 0 findings, and `npm run audit:deps` exits
   with 0. `.github/dependabot.yml` has no `ignore` rule. The documents named in step 5 state the
   installed versions, and none still calls this feature future work.

### Existing test files this Brief allows to change
- **`src/app/core/directives/fade-in.directive.spec.ts`** — the fake gains `scrollMargin`, which
  TypeScript's newer browser types require. All assertions stay.
- **`src/testing/test-main.ts`** — the test environment comes from
  `@angular/platform-browser/testing`. If Angular 21 or 22 runs tests without `zone.js` by default,
  it also turns `zone.js` change detection on for every test. The guard and the two `errorOnUnknown`
  options stay.
- **Any other spec** — setup or waiting only, when a major version forces it, each listed with its
  reason at the Checkpoint. If an assertion would have to change, stop and report.

## Edge cases
- **Clean clone, no placeholder.** `npm ci` passes. `tsc --noEmit -p tsconfig.app.json` reports
  exactly 4 errors, all TS2307 for `../utils/gists/gists`, and the build fails only on that module.
- **When to stop and report.** A step cannot be made green within these rules; or it needs an
  install flag, `overrides`, a higher size limit, a looser type option or lint rule, or a new
  package not named here; or the page comparison shows a difference. The last green step is kept,
  and no later step starts.
- **Step 4 fallback.** Step 4 may change only `angular.json`, `karma.conf.js`, `package.json`,
  `package-lock.json` and `src/testing/test-main.ts`. If criterion 2 cannot be met that way, all
  five return to their state at the end of step 3: `@angular-devkit/build-angular` 22 stays, and
  Karma with it. Steps 0 to 3 are kept, step 5 goes on, and the error is recorded.
- **Fallback and audit.** If the old builder brings a `high` or `critical` finding, criterion 6
  fails. Stop and report: the developer chooses.
- **Coverage in step 4.** `@angular/build` 22 lists `istanbul-lib-instrument` ^6 as a peer, and
  `karma-coverage` 2.2 brings ^5.1. Add `istanbul-lib-instrument` `^6.0.0` as a dev dependency only
  if install or coverage fails without it.
- **Audit changes with time.** Record the date and the counts. `npm audit fix` is allowed, never
  with `--force`.

## Open questions / assumptions

### Decided by the developer (2026-12-29)
- One major at a time, `zone.js` and eager change detection kept, the packages and code edits of
  step 1, the last-step builder with its fallback, the Node versions, and the audit target.
- One branch, `chore/clean-clone-build`, and one pull request, shared with `content-in-repository`.
- The accepted difference in "The page comparison", when step 3 stopped on it: screenshots, text and
  every other element were identical in all 78 states. Any other difference still stops the work.

### Proposed defaults, confirmed at the Herald Checkpoint (2026-12-29)
- **Commits.** Artificer does all steps in one pass and saves a patch for each; after approval, each
  becomes one commit. Alternative: stop for approval after every step (five more pauses).
- **Page comparison.** Temporary script, not committed. Alternative: commit it as a tool, which
  later entries could use but the project would have to maintain.
- **Difference in a page.** Any difference stops the work, even one pixel. Alternative: accept a
  small tolerance.
- **New test in step 0.** Artificer writes it, so that it exists before the update; Sentinel
  reviews it. Alternative: Sentinel writes it at the end, with no result on Angular 19.
- **Audit not met.** Stop and report. Alternative: allow `overrides` for indirect packages.
- **README.** Only its version lines and the state of its commands change. Alternative: leave it for
  the new site.

### Assumptions for Artificer to verify
- From memory: Angular 21 makes zoneless the default, also in `TestBed`; Angular 22 makes OnPush the
  default, and its migration writes the eager strategy in each component, which is then a required
  edit; `ng update` may offer or apply an `@if`/`@for` rewrite, which is not.
- From memory: TypeScript 6 changes some `tsconfig` defaults; `*ngIf` and `*ngFor` still work in 22.
- From the npm registry, 2026-12-29: Angular 22 accepts TypeScript `>=6.0 <6.1` and `zone.js`
  `~0.15`; both builder packages still accept Karma 6. Not yet tried together in this project.
- The page comparison does not check Google's fonts or LinkedIn's badge, because it blocks both.
