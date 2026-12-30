# Content in the repository

## Context
The Quest Brief says the site's content lives in this repository, and its criterion 5 asks for a
clean clone that installs, builds and passes its tests. This is the last of the three steps to that
criterion, after `test-suite-repair` and `clean-clone-build`. What a visitor sees does not change.

## Scope
- **Content files.** Experience, education, certificates, projects and gallery images move from the
  Gists to five TypeScript files in a new folder, `src/app/core/content/`. Each is typed with its
  existing model, so the build checks every entry. The content moves verbatim.
- **Services.** The four services in `src/app/core/services/` keep their names, methods and
  promises, and read these files. Their address properties, `fetch` calls and error handling go. The
  six components that use them do not change.
- **A fresh copy on every call.** Each service method returns a new deep copy, as a new response
  did. The certificate list sorts the array it receives in place, so a shared array would change the
  order shown after a second sort.
- **The Gists module.** No file imports it, lines 43 and 44 of `.gitignore` go, and the untracked
  placeholder is deleted from the working copy.
- **Tests.** Tests on the real content (criterion 5), and the changes listed under "Existing test
  files this Brief allows to change".
- **Documents.** The ones in criterion 6 stop describing the Gists as the source.

### Contract for later entries
The models stay as they are, in one language. `bilingual-site`, `project-page` and `resume-pdf` may
change the format, and change the content files with it. `resume-experience` edits the jobs and
stays bound by the job rules in criterion 5, or changes them in its own Brief.

### The page comparison
The orchestrator supplies the script. It stays outside the repository, and a copy is kept in the
project's shared files. It compares two production builds: commit `1b30d81`, fed with the five
downloaded data files, and the new build, which is given no data.
- **Today, 21 states:** six pages and the hover on a project, each at widths 1440, 900 and 375. It
  compares address, title, elements, text, console errors and a full-page screenshot.
- **To add, sorting:** on `/cv`, sort the certificates by name, then by institution, then by year,
  and compare after each choice, at the three widths. This makes 30 states.
- **To add, blocked requests:** list every request to another host that the script blocks, for each
  build. Today it blocks them without saying so.
- **Self-check:** two runs over the `1b30d81` build show no difference.

## Out of scope
- Removing `inner-wip-content` and unused images: `unused-files-cleanup`.
- Correcting or adding texts, including those the move makes outdated, such as "Gist" in a project's
  technologies: `resume-experience`, `projects-page`, `project-page` and `this-site-page`.
- Showing the `links` of a project: `project-code-links`. They move as they are, and the page still
  shows an empty block, so nothing calls the host they name.
- Unknown project addresses: `not-found-page`. A second language: `bilingual-site`.
- Checking content at runtime, making the services synchronous, and lazy loading.
- Adding the nine new design images to this repository.
- Deleting the Gists, which is the developer's action. The live site reads them until the next
  deploy, and a rollback to the version live today would need them again.
- CI and deploying.

## Acceptance criteria
1. **Clean clone.** In a new clone with no added file, these exit with 0: `npm ci`,
   `npm run typecheck`, `npm run check-code`, `npm run build` and the full test suite. No file in
   `src/` contains `utils/gists`, `_URL` addresses of content, or a call to `fetch`, apart from the
   network guard and its test. `package.json` and `package-lock.json` do not change.
2. **Same content.** Each content file is deeply equal to its downloaded data file, checked once
   outside the repository: 4 jobs, 3 degrees, 23 certificates, 2 projects and 12 images, in the same
   order. Mixed image paths, bare logo names and the HTML in `links` are unchanged.
3. **Same site.** The page comparison, with both additions, shows no difference in its 30 states.
   The new build's list of blocked requests has no content address: only hosts that the `1b30d81`
   build also calls for fonts, icons and the LinkedIn badge.
4. **Late data still shows.** The test in `app.config.spec.ts` keeps its assertions, with a service
   that answers only after the page has settled. Removing `provideZoneChangeDetection` from
   `app.config.ts` still makes it fail (tried once, then undone).
5. **Tests on the content and the copies.** Through the services, with no fake:
   - a job at Dell Technologies lists Angular in its skills, and job titles are unique;
   - every job has at least one skill and one description, none of them blank;
   - the gallery has 12 images, each with an alt text that is not blank;
   - for each of the five lists, changing the returned array and a field of its first item does not
     change what the next call returns; the same holds for the project found by its address;
   - on the certificate list with the real content, sorting by name and then by year shows the same
     order as sorting by year alone.
6. **Documents.** `README.md`, `docs/architecture.md`, `docs/codemap.md`, ADR 0002 (role of the new
   folder), `guilds/stack/build.md`, `test.md` and `ship.md`, and `docs/conformance.md` (rows 2, 8,
   25, and what this feature settles in 20, 31, 32 and 33) describe the content as part of the
   repository. None still says a clean clone cannot build. No Guild rule changes.

### Existing test files this Brief allows to change
- **`src/app/app.config.spec.ts`** — setup only. `ExperienceService` is replaced by a fake whose
  `getExperienceItems()` returns a `deferred` promise. Both checks before the data arrives and the
  one after it stay.
- **`experience.service.spec.ts`, `education.service.spec.ts`, `image-gallery.service.spec.ts`**
  - Removed: the failed-request tests, since no request is left to fail.
  - Moved: the test that the network guard catches a `fetch` with no fake. It becomes a test of the
    guard itself in `src/testing/`, which calls `fetch` directly and still expects the violation.
  - All others keep their assertions and drop the fake request and invented addresses.
- **`about-me`, `about-me-ai`, `cv`, `homepage` and `homepage-cv` component specs** — setup only:
  they drop the fake `fetch` and use the real content. All assertions stay.
- **`src/testing/fake-fetch.ts`** — deleted once nothing uses it. `fake-images.ts`, `deferred.ts`
  and the network guard stay.
- **Any other spec** — not expected to change. If one must, stop and report.

## Edge cases
- **Sorting twice.** Name, then year: within a year, certificates return to their original order.
- **An address with no project.** `getPortfolioItemByRoute` still gives `undefined`, and the page
  behaves as today.
- **Invalid response.** The known defect, a body that cannot be read rejecting instead of giving an
  empty list, disappears with the request. It needs no test.
- **Missing field in a content file.** The type check and the build fail.
- **Timing.** Content can show earlier than today. Only settled pages are compared.
- **When to stop and report.** The page comparison shows a difference, the 6 MB limit is exceeded,
  or a new package, a looser type option or a looser lint rule seems necessary.

## Open questions / assumptions

### Decided by the developer, before this Brief
- The content leaves the Gists and moves verbatim; corrections and new texts come in later entries.
- One branch, `chore/clean-clone-build`, and one pull request, shared with `clean-clone-build`.
- The new design images stay out of the public repository.

### Proposed defaults, confirmed at the Herald Checkpoint (2026-12-30)
- **Split in two.** This feature moves the content; `unused-files-cleanup` deletes unused files.
  Alternative: keep both in one feature.
- **When the cleanup happens.** Right after this feature, in the same branch and pull request.
  Alternative: later, on its own.
- **The git rule that hides the addresses file.** It is removed. The developer's own copy, on their
  computer, would then appear as a new file, to be deleted by hand. Alternative: keep the rule.

### Assumptions
- TypeScript files instead of JSON, so that the build checks each entry against its model.
- No Guild coverage — used judgment: the folder `src/app/core/content/`. ADR 0002 gives no folder
  the role of holding fixed content.
- The current content meets criterion 5, from reading the data files; no test has run on it yet.
