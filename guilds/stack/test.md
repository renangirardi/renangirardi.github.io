# Stack profile — Test

> This Quest's own profile (`custom`). Written by Loremaster on 2026-12-29.
> Read with `guilds/testing-qa.md`; it loosens none of its rules.
> **Missing** marks what is not set up. `(to confirm)` marks what no project
> file confirms or no run has shown to work here.

## Running the suite
- Quiet run: `npm test -- --watch=false --browsers=ChromeHeadless
  --reporters=dots,seed --progress=false`. `seed` prints the random seed.
  Plain `npm test` keeps running and opens Chrome.
- Coverage: `npm run test:coverage --` with the same options.
- One file: add `--include=<path of the spec>`. Every spec is still
  type-checked.
- A clean clone cannot run the suite: the Gists module is missing
  (`content-in-repository`). It runs with a local placeholder.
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
- The installed build tools (19) accept Karma. Whether version 22, the
  target of `clean-clone-build`, does is (to confirm). Changing the runner
  is a decision for the developer, not part of this profile.

## Setup
- `karma.conf.js` and the `test` target in `angular.json`;
  `tsconfig.spec.json` adds Jasmine's types.
- The `test` target's `main` is `src/testing/test-main.ts`: it starts
  Angular's test environment and the network guard. Shared fakes are also in
  `src/testing/`, which coverage excludes.
- There are no import aliases to resolve.
- Tests run in random order (`random: true`). To replay a run, set `seed` in
  `karma.conf.js` to the number it printed.
- Rule: a test never reaches the network. Fake requests (`fakeFetch`, or a
  fake service) and stop scripts from other hosts from being added. The
  guard fails a test on an unfaked `fetch` or a foreign script, even when the
  code catches the error. It does not watch XMLHttpRequest, images, styles,
  fonts, iframes, WebSocket or `sendBeacon`, a few rare ways of adding a script
  (listed in `network-guard.ts`), or anything after the last test.

## Coverage
- `/lib` here is `src/app/core/utils/`: at least 80% of lines.
- No threshold is set. **Missing**. Proposed: the `check` option of
  `karma-coverage`, limited to that folder (to confirm). The HTML report
  stops with an error in `istanbul`; the totals are still printed.
- Reports go to `coverage/angular-site/`, which git ignores.
- Its two files, `calculate-age.ts` and `simple-icons-slugs.ts`, have no
  test of their own.

## Layers
- **Pure logic** (`src/app/core/utils/`): plain Jasmine, without `TestBed`.
- **Services** (`src/app/core/services/`): `TestBed`, with a fake `fetch`,
  including the failure case. Set the service's address in the spec when the
  fake depends on it; no test depends on the Gists module's values.
- **UI** (`src/app/shared/`, `src/app/features/`, `src/app/core/directives/`):
  `TestBed`; act on the rendered page and check what it shows.
  - A component needs a test when its template has an event binding
    (`(click)`, `(change)`) or a condition, or its class has a
    `@HostListener` or changes its own state. A script can find the first
    and third; the rest is reviewed by an agent.
  - Do not check `ng-reflect-*` attributes: they are a debugging aid, and
    newer Angular versions stop writing them (to confirm). No test does.
  - To check that data shows when it arrives, use `autoDetectChanges()` and
    a promise the test resolves (`deferred`), with no `detectChanges()` after.
- Tests sit next to the file they test, as `<name>.spec.ts`. All 38 do.
