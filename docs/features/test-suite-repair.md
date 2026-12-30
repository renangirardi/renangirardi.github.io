# Test suite repair

## Context
The Quest Brief's criterion 5 asks for install, build and tests that work from a clean clone. This
is the first of three steps to it: a green test suite on the current Angular 19, so that each step
of the move to Angular 22 (`clean-clone-build`) can be checked against it.

## Scope
- Bring the build tools (`@angular/cli`, `@angular-devkit/build-angular`) from 21 down to 19, to
  match the framework, and TypeScript up to `~5.8`. Angular 19.2 accepts TypeScript `>=5.5 <5.9`
  (peer range in `package-lock.json`). This is temporary: `clean-clone-build` moves all of it to 22.
- Repair the tests that do not compile or do not pass, and keep every test off the network.
- Add tests that record what the site does today in the places the update can break.
- Run tests in random order (`docs/conformance.md`, row 19).
- Update what these changes make outdated in `docs/architecture.md`, `guilds/stack/build.md` and
  `guilds/stack/test.md`, including the commands seen working. No Guild rule changes.

No file in `src/` other than specs and shared test helpers changes.

### The local placeholder
The module `src/app/core/utils/gists/gists` is ignored by git and missing from a clean clone. Until
`content-in-repository` removes the need for it, checks run with a placeholder `gists.ts` there:
- It exports `Gists` with `EXPERIENCE_URL`, `EDUCATION_URL`, `CERTIFICATES_URL`, `PORTFOLIO_URL` and
  `IMAGES_URL`, each an invented address under `https://example.invalid/`.
- It is never committed, and no test depends on its values.
- If the real file is already there, it is kept and used instead. It is never overwritten.

## Out of scope
- Angular 22, source changes, removing packages, the Node version and `npm audit` findings:
  `clean-clone-build`.
- Replacing the Gists, and checks on the real content: `content-in-repository`.
- Coverage threshold (row 18): later, with the CI pull request.
- Formatting the whole project (row 12), stricter type options, `angular-eslint` (row 14), CI.
- Changing the test runner. Karma and Jasmine stay.
- Fixing defects the new tests reveal. They are reported at the Checkpoint.

## Acceptance criteria
1. **Install.** `npm ci` succeeds without flags and without an `.npmrc` that relaxes peer checks.
   All `@angular/*` packages and `@angular-devkit/build-angular` are on major version 19.
2. **Build and checks.** With the placeholder, `npm run build`, `npm run typecheck` and
   `npm run check-code` exit with 0. The build's existing size warning (over 5 MB) is allowed.
   Without it, `tsc --noEmit -p tsconfig.app.json` reports exactly 4 errors, all TS2307 for
   `../utils/gists/gists`, and the build fails only on that module.
3. **Tests.** With the placeholder, `npm test -- --watch=false --browsers=ChromeHeadless` exits with
   0, with all 38 existing spec files included. No test is skipped or focused (`xit`, `xdescribe`,
   `fit`, `fdescribe`, `pending`), and none is removed except those listed below.
4. **No network.** A shared guard fails any test that calls `fetch` without a fake, or adds a script
   from another host to the page. It fails the test even when the code under test catches the error,
   as three of the services do. The suite passes with the guard on.
5. **Today's behavior is recorded** by new tests that use faked data:
   - a. The home CV section, CV experience, CV education, project list, project details and image
     gallery each show an item from the data once it arrives, with no `detectChanges()` call by the
     test after that moment (`autoDetectChanges` is allowed).
   - b. With 12 images, the gallery shows images 1 to 6 for `about-me-1`, and 7 to 12 for
     `about-me-2`.
   - c. Clicking a gallery image shows it enlarged, and pressing Escape hides it.
   - d. In the project list, a window `resize` event to a width of 950 shows every project's
     details without hovering. A `resize` to 951 hides them again.
6. **Random order.** `karma.conf.js` has `random: true`, and the suite passes in three runs in a row
   with different seeds. The seeds are reported at the Checkpoint.

### Existing tests this Brief allows to change
Any other change to an assertion is not allowed. Setup, teardown and waiting may change in any spec
where criteria 3, 4 or 6 need it, with every assertion kept.

- **`image-gallery.service.spec.ts`** — calls `getAboutMeImages1` and `getAboutMeImages2`, which the
  service does not have.
  - Kept: the service is created. For `getAboutMeImages`, with a faked `fetch`: it returns a list,
    every item has a text `src` and `alt`, and changing the returned list does not change the next.
  - Moved: the 6 + 6 split goes to `image-gallery.component.spec.ts` (criterion 5b), because the
    component does it.
  - Removed: the "AI Cthulhu" alt text checks. They test real content (`content-in-repository`).
  - Added: a failed request rejects, as it does today.
- **`experience.service.spec.ts`** — reads the real network. It now uses a faked `fetch`.
  - Kept: created, returns a non-empty list, required fields, and no mutation.
  - Removed, because they test real content (`content-in-repository`): specific Dell entry, unique
    job titles, at least one skill, at least one description.
  - Added: a failed request returns an empty list.
- **`education.service.spec.ts`** — its fake recognizes `education.json` and `certificates.json`,
  names that come from the ignored file. The spec sets its own addresses on the service instead.
  All six tests keep their assertions.
- **`cv-experience.component.spec.ts`** — its fake returns a list instead of a promise, which does
  not compile. All four tests keep their assertions.
- **`cv-education.component.spec.ts`** — the same problem. All seven tests keep their assertions;
  the three about sorting wait for `sortCertificates` to finish.
- **`portfolio.component.spec.ts`** — no provider for `ActivatedRoute`. All seven tests stay. The
  title is checked as the text of the page's `h1`, not as `ng-reflect-title`, a debugging attribute.
- **`portfolio-item.component.spec.ts`** — the same missing provider. "Should create" stays.
- **`cv.component.spec.ts`** — the title is checked as the text of the `h1`, not as
  `ng-reflect-title`. The other five tests keep their assertions.
- **`contact.component.spec.ts`** — adds LinkedIn's script to the page. The spec stops the script
  from loading. All three tests keep their assertions.

## Edge cases
- **Services that hide errors.** Experience, education and portfolio return an empty list when a
  request fails, so an unfaked call could pass unnoticed. Criterion 4 covers it.
- **Gallery service.** It handles no errors, so an unfaked call can also show up as an unhandled
  rejection in another test. Specs that render the gallery need fake data: the gallery itself,
  `about-me-ai` and `about-me`.
- **Fewer than 12 images.** The gallery then adds empty entries, which its template cannot show.
  Fakes use 12. Not fixed here; reported for `content-in-repository`.
- **Shared state in random order.** `fade-in.directive.spec.ts` replaces the browser's
  `IntersectionObserver` and never restores it. It must be restored after each test.
- **Timers.** The home banner starts a repeating timer and never stops it. It must not make another
  test fail.
- **Unknown project address.** The details page is left without data to show. Known, and covered by
  `not-found-page`; no test here freezes it.

## Open questions / assumptions

### Decided at the Herald Checkpoint (2026-12-29)
- `clean-clone-build` was too large for one pass and was split. This feature comes first.
- Order: `test-suite-repair`, `clean-clone-build`, `content-in-repository`, on one branch, with one
  pull request when all three are done. Until then, a clean clone still cannot build.
- Checks on real content are removed here and named in `content-in-repository`.
- Random test order belongs here. The coverage threshold comes later, with CI.

### Assumptions
- The versions were tried in a throwaway copy on 2026-12-29, with Node 26.15.1: `npm ci` needed no
  flags, and the build passed with a placeholder. Lint passed on them too, and the app's type
  check reported only the 4 known errors without the placeholder.
- Criterion 5a checks each component, not the application's own `zone.js` setting.
  `clean-clone-build` checks that setting.
- `npm audit` will still report `high` and `critical` findings after this feature.
- Proposed: the guard and any other shared helper go in `src/testing/`, a folder the stack profile
  allows once suites share helpers. Artificer may choose another place if the test setup needs it.
