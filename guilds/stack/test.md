# Stack profile — Test

> This Quest's own profile (`custom`). Written by Loremaster on 2026-12-29.
> Read with `guilds/testing-qa.md`; it loosens none of its rules.
> **Missing** marks what is not set up. `(to confirm)` marks what no project
> file confirms or no run has shown to work here.

## Running the suite
**The suite does not start today**: the Angular packages do not match
(`docs/conformance.md`, "Before"). None of these commands was seen working.
- Quiet run: `npm test -- --watch=false --browsers=ChromeHeadless`
  (options to confirm). Plain `npm test` keeps running and opens Chrome.
- Coverage: `npm run test:coverage -- --watch=false
  --browsers=ChromeHeadless` (options to confirm).
- One file: add `--include=<path of the spec>` (to confirm).
- `karma.conf.js` uses the `progress` and `kjhtml` reporters. A summary-only
  reporter is (to confirm).
- Expected-failure marker (`it.fails` in the Guilds): **none**. Jasmine's
  `xit` and `pending()` skip a test instead of checking that it still
  fails, so they do not replace it and are not used for known defects.
  Until the developer decides how to record one, a known defect stays an
  ordinary failing test, which blocks.

## Tools
- Runner: Karma 6.4, started by `ng test`.
- Test library: Jasmine 5.4, with Angular's `TestBed`.
- Browser: Chrome, through `karma-chrome-launcher`. It must be installed on
  the machine that runs the tests.
- Coverage: `karma-coverage`.
- The installed build tools (21) still accept Karma. Whether version 22, the
  target of `clean-clone-build`, does is (to confirm). Changing the runner
  is a decision for the developer, not part of this profile.

## Setup
- `karma.conf.js` and the `test` target in `angular.json`;
  `tsconfig.spec.json` adds Jasmine's types.
- There are no import aliases to resolve.
- Tests run in a fixed order (`random: false`), which can hide state that
  leaks from one test into the next. Proposed: turn random order on once
  the suite runs.
- Rule: a test never reaches the network; requests are faked, for example
  with `spyOn(window, 'fetch')`. **Not met today**:
  `experience.service.spec.ts` reads the real Gist, other specs render
  components with the real services, and the contact page's spec loads
  LinkedIn's script.

## Coverage
- `/lib` here is `src/app/core/utils/`: at least 80% of lines.
- No threshold is set. **Missing**. Proposed: the `check` option of
  `karma-coverage`, limited to that folder (to confirm).
- Reports go to `coverage/angular-site/`, which git ignores.
- Its two files, `calculate-age.ts` and `simple-icons-slugs.ts`, have no
  test of their own.

## Layers
- **Pure logic** (`src/app/core/utils/`): plain Jasmine, without `TestBed`.
- **Services** (`src/app/core/services/`): `TestBed`, with a fake `fetch`,
  including the failure case.
- **UI** (`src/app/shared/`, `src/app/features/`, `src/app/core/directives/`):
  `TestBed`; act on the rendered page and check what it shows.
  - A component needs a test when its template has an event binding
    (`(click)`, `(change)`) or a condition, or its class has a
    `@HostListener` or changes its own state. A script can find the first
    and third; the rest is reviewed by an agent.
  - Do not check `ng-reflect-*` attributes: they are a debugging aid, and
    newer Angular versions stop writing them (to confirm). Two tests do:
    `cv.component.spec.ts` and `portfolio.component.spec.ts`. Check both in
    the move to Angular 22 (`clean-clone-build`).
- Tests sit next to the file they test, as `<name>.spec.ts`. All 38 do.

## Known to need repair
Backlog: `clean-clone-build`.
- `src/app/core/services/image-gallery.service.spec.ts` calls
  `getAboutMeImages1` and `getAboutMeImages2`, which the service does not
  have. It expects lists, and the service returns a promise.
- `cv-experience.component.spec.ts` has a type error: its fake returns a
  list where the service returns a promise.
- `cv-education.component.spec.ts` fakes the service with plain lists where
  the component expects promises (from reading, not run).
