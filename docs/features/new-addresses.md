# New addresses

## Context
The Quest Brief says that the current addresses lead to the new pages. This step gives the pages
their final addresses and forwards the old ones, so that later entries replace each page without
moving it again. It builds on `direct-links`, which made every address open directly.

## Scope
**The address table.** Renan chose these names on 2026-12-30. The rest of this Brief says "old address" and "new address" for these two columns.

| Old address | New address |
|---|---|
| `/about-me` | `/about` |
| `/cv` | `/resume` |
| `/portfolio` | `/projects` |
| `/portfolio/portfolio-item/personal-website` | `/projects/this-site` |
| `/portfolio/portfolio-item/pantry-planner-mobile` | `/projects/pantry-planner` |

A page whose address stays the same leaves the table: it has nothing to forward.

- **Pages** open at their new addresses. Every project, including later ones, opens under the
  parent address shown in the last two rows. Its last part is the `route` value in
  `src/app/core/content/portfolio.ts`, which later project entries rely on.
- **Links** inside the site point to the new addresses: desktop menu, mobile menu, Home buttons,
  the "next page" blocks and the project grid.
- **Old addresses** forward to the new ones, for as long as the site exists.
- **Files**: `npm run build` writes both files (`<address>.html` and `<address>/index.html`) for
  every new address, every old address and `/contact`.

GitHub Pages has no redirects, so an old address needs its own files, which answer with status 200
and then forward. Forwarding happens inside the application (see "Open questions / assumptions").

## Out of scope
- `/contact`, which stays as it is: `contact-footer`.
- Unknown addresses, unknown projects and `404.html`: `not-found-page`.
- Addresses under `/pt`: `bilingual-site`.
- Visible words: link and button labels, headings, texts, project names and browser tab titles
  stay. "Portfolio" may therefore sit at an address with another name until `site-header`,
  `projects-page` and the other page entries replace it.
- The look (`visual-identity`), and the mobile menu's ordinary links, which reload the page
  (`site-header`).
- Renaming components, folders or image paths, such as `AboutMeComponent` or
  `assets/images/about-me/`. Visitors do not use them as page addresses.
- Deploying, which belongs to `/quest-ship`, and deleting the Gists. The live site is still the
  old version and reads them.

## Acceptance criteria
1. **Pages and links.** Each new address shows the page its old address showed, with the same tab
   title. Every link listed in Scope leads straight to a new address, and no link in the site
   points to an old one.
2. **Forwarding.** Opening each old address shows the page of its row, and the address bar ends at
   the new address. This also holds with a trailing slash.
   - The query string and fragment are kept: `?a=1&a=2#b` arrives unchanged.
   - The old address leaves no entry in the browser history. A visitor who goes from Home to an
     old address, then presses Back once, is on Home.
   - Every row is tested, and every forward leads to a page that exists.
3. **Built files, checked by an agent.** After `npm run build` from a clean `dist/`, a plain static
   server with no fallback to `index.html` serves the output. Every new address, every old address
   and `/contact` ends in status 200, with and without a trailing slash, and meets criteria 1
   and 2 in a browser. No request for the site's own files fails. The result is reported at the
   Checkpoint. It is not a permanent test: none covers the build script until there is a CI.
4. **Checks pass.** `npm run typecheck`, `npm run check-code`, `npm run build` and the full test
   suite exit with 0. Existing tests change only as listed under "Existing tests" below. Criterion
   2 of `direct-links` (no forgotten page) still holds, for pages and projects.
5. **Documents.**
   - `docs/architecture.md`: risk 7 says how old addresses are forwarded and leaves only
     `/contact`, for `contact-footer`. Risk 3 no longer gives an old address as its example.
   - `guilds/stack/ship.md`, "Addresses": the build also writes files for old addresses, which
     forward.
   - `docs/codemap.md`: the route table shows the new addresses and names the forwards.
6. **Live site, checked in `/quest-ship`.** After the deploy, every new and old address ends in
   status 200, with at most one 301, to the same address with a trailing slash. Old addresses then
   forward as in criterion 2. This does not block finishing the feature in `/quest-forge`.

### Existing tests
Baseline: 188 passing, 0 failing, with the 14 characterization tests. These may change, by subject:
- **Which address opens which page**, in `app.routes.spec.ts`: page and project addresses move to
  the new ones. Old addresses, asserted there to open a page of their own, are now asserted to
  forward. This replaces criterion 3 of `direct-links` for old addresses only.
- **Which addresses get a file**, in `app.routes.spec.ts` and `list-page-addresses.spec.ts`: the
  project page's path and the expected addresses. Old addresses stay asserted as listed.
- **Where a link leads**, in `portfolio.component.spec.ts` (click on a project),
  `about-me.component.spec.ts` and `cv.component.spec.ts` (next page), and in the 14
  characterization tests of the header and Home buttons: only the destination.
- **Old addresses used only as an example input**, in `app.config.spec.ts`,
  `next-page.component.spec.ts`, `list-page-addresses.spec.ts` and the header's link tests (the
  inner page they start on): may be retargeted, with the assertions kept. The header's link tests
  may also move to `app.component.spec.ts` (fix pass, 2026-12-30).

These stay asserted: labels, headings and texts; the rejection of bad routes and bad project
`route` values; and no page and no file at `/portfolio/portfolio-item`.

## Edge cases
- **Unknown project under the old project address**, such as `/portfolio/portfolio-item/nope`: it
  is not forwarded. It is treated as any unknown address, which `not-found-page` owns.
- **Unknown project under the new parent address**: behaves as an unknown project does today. This
  includes an old project name there, such as `personal-website`, which was never an address.
- **Query string or fragment**: the site reads neither. Absent, empty, unknown or repeated values
  do not change the page. A router redirect may drop them, so criterion 2 tests that they stay.
- **Trailing slash**: a static server may add one before the application loads. The final address
  may have it or not.
- **Addresses ending in `.html`**, old or new: files answer with 200 but no page exists for them, as
  today. `not-found-page` owns them.
- **A tab still open on the previous version** when the new one is deployed: its links use old
  addresses, so any that reload the page are forwarded.
- **A project added later** has no old address and needs no forward.

## Open questions / assumptions

### Decided by the developer (2026-12-30)
- **The names** in the address table. Alternatives set aside: keep `/cv`; or keep `/portfolio`,
  with projects at `/portfolio/<name>`.

### Proposed defaults, confirmed at the Herald Checkpoint (2026-12-30)
- **Forwarding happens inside the application.** The old files stay copies of the application
  shell. Alternative set aside: small HTML pages that redirect. They would work before the
  application loads, but add a second kind of file, and need a script to keep the query string and
  fragment.
- **An unknown project under the old project address is not forwarded.** Alternative set aside:
  send it to the project list, which would hide that the project does not exist.
- **Visible words and tab titles stay**, as in "Out of scope". Alternative set aside: rename the
  menu labels now, ahead of the approved texts.
- **Old addresses are kept with no end date.** Alternative set aside: remove them after a period,
  which would break links shared elsewhere.

### Assumptions
- The feature fits one Artificer pass: pages move, and no new screen is added.
- GitHub Pages serves these files as `direct-links` assumes. Only criterion 6 confirms it.
