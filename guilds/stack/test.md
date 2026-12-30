# Stack profile — Test

> This Quest's own profile (`custom`). Written by Loremaster on 2026-12-29.
> Read with `guilds/testing-qa.md`; it loosens none of its rules.
> **Missing** marks what is not set up. `(to confirm)` marks what no project
> file confirms or no run has shown to work here.

## Running the suite
- Quiet run: `npm test -- --watch=false --browsers=ChromeHeadless
  --reporters=dots,seed --progress=false`. `seed` prints the random seed.
  Plain `npm test` keeps running and opens Chrome.
- Coverage: `npm run test:ci`, which is `test:coverage` with those options, as
  CI runs it.
- One file: add `--include=<path of the spec>`. Every spec is still
  type-checked.
- Expected-failure marker (`it.fails` in the Guilds): **none**. Jasmine's
  `xit` and `pending()` skip a test instead of checking that it still
  fails, so they do not replace it and are not used for known defects.
  Until the developer decides how to record one, a known defect stays an
  ordinary failing test, which blocks.

## Tools
- Runner: Karma 6.4, started by `ng test` (`@angular/build:karma`).
- Test library: Jasmine 5.4, with Angular's `TestBed`.
- Browser: Chrome, through `karma-chrome-launcher`. It must be installed on
  the machine that runs the tests.
- Coverage: `karma-coverage` 2.2, with `istanbul-lib-instrument` 6, which
  `@angular/build` needs for it.
- Changing the runner is a decision for the developer, not part of this
  profile.

## Setup
- `karma.conf.js` and the `test` target in `angular.json`;
  `tsconfig.spec.json` adds Jasmine's types.
- The `test` target's `main` is `src/testing/test-main.ts`: it starts
  Angular's test environment, with `zone.js` change detection, and the network
  guard. Shared fakes are also in
  `src/testing/`, which coverage excludes.
- There are no import aliases to resolve.
- Tests run in random order (`random: true`). To replay a run, set `seed` in
  `karma.conf.js` to the number it printed.
- Rule: a test never reaches the network. Fake a service to decide the data
  or when it arrives, and stop scripts from other hosts from being added. The
  guard fails a test on an unfaked `fetch` or a foreign script, even when the
  code catches the error. It does not watch XMLHttpRequest, images, styles,
  fonts, iframes, WebSocket or `sendBeacon`, a few rare ways of adding a script
  (listed in `network-guard.ts`), or anything after the last test.

## Coverage
- `/lib` here is `src/app/core/utils/`: at least 80% of lines.
- Floor: `check.global.lines` in `karma.conf.js`, 99, for that folder taken as a
  whole. Coverage elsewhere never fails the run. It is raised by hand, in the
  feature that raises coverage.
- A file that no test loads is not counted. A run of one file with coverage can
  fail the floor.
- A pattern that matches no file passes silently. After changing the pattern or
  updating Angular, set the floor to 100 once and see the run fail.
- Reports go to `coverage/angular-site/`, which git ignores.
- `calculate-age.ts` has no test of its own. `simple-icons-slugs.ts` is tested
  through the icon component, `simple-icons.component.icons.spec.ts`.

## Layers
- **Pure logic** (`src/app/core/utils/`): plain Jasmine, without `TestBed`.
- **Services** (`src/app/core/services/`): `TestBed`. The content services
  use the real content and no fake. The page-language service
  (`language.service.ts`, rule in `src/app/core/utils/page-language/`) reads
  no content.
- **UI** (`src/app/shared/`, `src/app/features/`, `src/app/core/directives/`):
  `TestBed`; act on the rendered page and check what it shows.
  - A component needs a test when its template has an event binding
    (`(click)`, `(change)`) or a condition, or its class has a
    `@HostListener` or changes its own state. A script can find the first
    and third; the rest is reviewed by an agent.
  - Do not check `ng-reflect-*` attributes: they are a debugging aid, and
    Angular writes them only with `provideNgReflectAttributes()`. No test does.
  - To check that data shows when it arrives, use `autoDetectChanges()` and
    a promise the test resolves (`deferred`), with no `detectChanges()` after.
- Tests sit next to the file they test, as `<name>.spec.ts`. All do.
