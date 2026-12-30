# Direct links

## Context
The Quest Brief asks that opening the address of any inner page directly shows that page and does
not return HTTP 404 (criterion 2). Today only `/` exists as a file, so every other address answers
with 404. This step fixes the addresses the site has now; `new-addresses` comes next.

## Scope
`npm run build` also creates the files that let each of these addresses open directly:
- `/about-me`, `/cv`, `/portfolio` and `/contact`.
- `/portfolio/portfolio-item/<route>`, one per project in `src/app/core/content/portfolio.ts`:
  today `personal-website` and `pantry-planner-mobile`.

Each address gets two files, `<address>.html` and `<address>/index.html`. `/portfolio` is both a
page and the parent folder of the project pages, so one form alone may not answer both with and
without the trailing slash.

Constraints; the mechanism is otherwise free:
- The files are made inside `npm run build`. `npm run deploy` only publishes the folder.
- Every file keeps `<base href="/">`, or the inner pages would look for scripts and images in the
  wrong folder.
- Prerendering is not required. It would first need the four browser-only places in
  `docs/architecture.md`, risk 2, to be fixed.

Update the documents named in criterion 5.

## Out of scope
- New page names, and forwarding the old addresses to them: `new-addresses`.
- Unknown addresses, unknown projects and `404.html`: `not-found-page`.
- Addresses under `/pt`: `bilingual-site`, which will need files for them too.
- Removing `/contact`: `contact-footer`.
- Any change to how the pages look, their texts or the site's links.
- Deploying, which belongs to `/quest-ship`, and deleting the Gists.

## Acceptance criteria
1. **Files made by the build.** After `npm run build` from a clean `dist/`, both files of each
   address in Scope exist in `dist/angular-site/browser`, and each contains `<base href="/">`.
2. **No forgotten page.** A project added to `portfolio.ts` gets its files with no other edit, or
   `npm run build` or the test suite fails and names the missing address. The same holds for a page
   added to `src/app/app.routes.ts`.
3. **Pages open directly.** The build output is served by a plain static server with no fallback to
   `index.html`. Each address in Scope ends in status 200 and shows the same page as when reached
   from the site's links. This also holds with a trailing slash, with `?a=1` and with `#a`. No
   request for the site's own files fails. `ng serve` does not count: it has that fallback.
4. **Checks pass.** `npm run typecheck`, `npm run check-code`, `npm run build` and the full test
   suite exit with 0. The 142 existing tests pass with no assertion changed; new ones may be added.
5. **Documents.**
   - `docs/architecture.md`: risk 1 no longer says that only `/` exists as a file, and says what
     remains for `not-found-page`. Risk 2 no longer names this feature, and risk 7 names
     `new-addresses` in its place.
   - `guilds/stack/ship.md`: "Addresses" says the build makes the files, and for which pages.
   - `docs/codemap.md`: updated if a module or script is added.
6. **Live site, checked in `/quest-ship`.** After the deploy, each address in Scope ends in status
   200, with at most one 301, to the same address with a trailing slash. This does not block
   finishing the feature in `/quest-forge`.

## Edge cases
- **Redirect to the trailing slash.** A static server may send `/about-me` to `/about-me/`. One such
  redirect is accepted, locally and on the live site.
- **`/portfolio/portfolio-item`**, with no project, is not a page. It gets no file.
- **Addresses ending in `.html`.** `/about-me.html` and `/about-me/index.html` will now answer with
  200, but the application has no route for them. Nothing links to them; `not-found-page` owns them.
- **Query string and fragment.** The site uses neither. Both are ignored, and the page shows as
  usual.
- **Bad project `route`.** An empty or repeated `route`, or one with characters other than lowercase
  letters, digits and hyphens, makes the build or the test suite fail. No file is written outside
  the project's own folder.
- **Another route with a parameter.** The build cannot guess its addresses, so criterion 2 applies:
  a check fails until they are listed.

## Open questions / assumptions

### Decided by the developer, before this Brief
- The original entry is split in two (2026-12-30): `direct-links` now, `new-addresses` next.

### Proposed default, confirmed at the Herald Checkpoint (2026-12-30)
- **Every file holds the same application shell as `/`**, so the page appears once the application
  loads. Alternative set aside: the full text of each page in its file. That is better for search
  engines and link previews but is much more work, and could go with `bilingual-site`.

### Assumptions
- GitHub Pages serves `<address>.html` or `<address>/index.html` with status 200. This comes from
  general knowledge, not from a test on this site. Only criterion 6 confirms it.
