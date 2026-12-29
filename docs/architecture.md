# Architecture

> The project as it is, documented by Loremaster in `/quest-adopt` on
> 2026-12-29, from the code at commit fa5991d. It is not the design of the
> new site. Modules and their dependencies: `docs/codemap.md`. Tools and
> commands: `guilds/stack/`. Deviations: `docs/conformance.md`.

## Overview
A single-page application that runs entirely in the visitor's browser.
There is no server, no login and no user input beyond navigation and one
sort control. The build produces static files, which GitHub Pages serves.

## Stack
| Part | Today | Reason |
|---|---|---|
| Framework | Angular 19, standalone components | Angular kept by the Brief; version: not recorded |
| Build tools | `@angular/cli` and `build-angular` 19 | matches the framework |
| Language | TypeScript 5.8, `strict` | the newest line Angular 19 accepts |
| Styling | plain CSS, one file per component | own components instead of a UI library (README) |
| Icons | `simple-icons`, Material Symbols from Google | reason not recorded |
| Tests | Karma and Jasmine | reason not recorded |
| Host | GitHub Pages | kept by the Brief, at the same address |

The Quest's `stack` is `custom`: Angular on GitHub Pages is a deviation from
the Architecture Guild default, accepted with the host's limits in
[ADR 0001](adr/0001-angular-on-github-pages.md).

**The framework and the build tools are on the same major version, 19**, so
`npm ci` needs no flags. At adoption the build tools were on 21 and nothing
installed (`docs/conformance.md`, "Before"); `test-suite-repair` brought
them down, for the time being. A clean clone still does not compile (see
"Persistence"). Decided: `clean-clone-build` moves the framework and the
build tools together to Angular 22, with the TypeScript that version
requires (to confirm when forging).

## Persistence
**No database, and none is needed**: the site stores nothing about its
visitors. It reads content only.

- Experience, education, certificates, projects and gallery images are
  JSON documents in GitHub Gists, fetched in the browser on each visit.
  Reason not recorded.
- The module with their addresses is ignored by git, so a clean clone does
  not compile. Reason not recorded.
- The response is used as if it had the expected type; nothing checks its
  shape or its HTTP status. Three of the four services return an empty list
  when the request itself fails, but they return `response.json()` without
  `await`, so a response that cannot be read is not caught. The gallery
  service has no error handling.
- The Brief moves this content into the repository. Backlog:
  `content-in-repository`. After that, git is the only store.

## Modules
Three layers, as the README describes them:

- `src/app/core/` — content types, content services, small functions, and
  the fade-in directive. Imports nothing from the other two.
- `src/app/shared/` — visual components without a page of their own.
  Imports from `core/`. The image gallery fetches its own data, so it is
  not a purely visual component.
- `src/app/features/` — the pages, and blocks used by several pages.
  Imports from `core/` and `shared/`. No page imports another page.

Reason for the split, from the README: clear boundaries and room to grow.
No circular import was found by reading the imports; no tool checks it.

### Pure logic
The folder the Guilds call `/lib` is `src/app/core/utils/`, with the types
in `src/app/core/models/`. It holds only two small files. Most of the logic
there is sits inside components (`docs/conformance.md`, row 6). The role of
each sub-folder of `core/` is in [ADR 0002](adr/0002-roles-inside-core.md).

### Behavior worth knowing
- Pages are loaded together: no route is lazy-loaded. Reason not recorded.
- Each component fetches its content when it is created, with no cache.
  Changing the certificate order fetches the certificates again.
- An unknown address matches no route. An unknown project leaves the
  details page with no data to show.
- `inner-wip-content`, in `src/app/features/components/`, is used only by
  its own test.
- The home page's projects section is switched off in the code.
- The desktop menu navigates inside the application; the mobile menu uses
  ordinary links, so each tap loads the page again from the server.
- The production build accepts up to 6 MB of initial files. The icon
  component imports the whole `simple-icons` package, because it picks
  icons by name at runtime. Reason for the limit: not recorded.

## Publishing
`npm run build` writes static files, and `npm run deploy` publishes them
from the developer's machine. There is no CI. Detail:
`guilds/stack/ship.md`.

- Merging to `main` publishes nothing: production changes only when the
  deploy command runs.
- GitHub Pages runs no code of ours: no server-side logic, redirects,
  health route or runtime logs. Accepted in ADR 0001.
- Direction, not built yet: publish from CI, started by hand, so that each
  deploy matches a commit.

## Extensibility risks
Places where the current structure may not hold once a backlog entry is
detailed. They name the decision to take, not the answer.

1. **Direct links on a static host** — `direct-links`, `not-found-page`.
   Only `/` exists as a file. A fallback `404.html` can show the right page,
   but still answers with status 404, which would fail the
   Brief's criterion 2. The `gh-pages` branch already holds a
   `404.html` identical to `index.html`, so an inner address answers with
   status 404 today (tried on the site, 2026-12-29).
   Each address then needs a real file at build time.
2. **Generating pages at build time** — `direct-links`, `bilingual-site`.
   Angular's package for this (`@angular/ssr`) is not installed. Four places
   use browser-only features while a component starts, and would fail
   outside a browser: the home banner, the project list, the contact page
   and the fade-in directive.
3. **Two languages under `/pt`** — `bilingual-site`, and every entry with
   text. Today all texts, page titles and button labels are written in the
   templates and routes, `<html lang="en">` is fixed, and some links are
   absolute (`/cv`). The language mechanism affects the addresses, the build
   and the content format, so it should be settled before the page entries.
4. **Content format** — `content-in-repository`. The types hold one
   language, and dates are free text (`year: string`). A format chosen only
   to move the data would be changed again by `bilingual-site`,
   `project-page` and `resume-pdf`. Read those three before choosing it.
5. **Reading content without a request** — `content-in-repository`. Every
   consumer waits for a request today. Whether the services stay, and
   whether they stay asynchronous, changes all pages and their tests.
6. **Project fields** — `project-page`, `project-code-links`, `dell-page`.
   `PortfolioItem` has a description and a list of features, with no fields
   for problem, role, hardest part or result, and `links` has no labels.
   Items without code, images or both must be valid.
7. **Old addresses** — `direct-links`, and the entries that replace each
   page. The four old page addresses and the old project addresses
   (`/portfolio/portfolio-item/...`) must lead to the new pages. The host
   has no redirects, so they need static files or a rule in the
   application. The old project names are in the Gists, not in this
   repository: record them when `content-in-repository` moves the data.
8. **Résumé PDF** — `resume-pdf`. Nothing in the project generates a PDF.
   The PDF and the page need the same content source, or they will differ.
9. **Design tokens** — `visual-identity`. Colors are CSS variables plus
   loose values in the components. The UX/Frontend Guild asks for one
   TypeScript token file, which plain CSS files cannot read by themselves.
10. **Angular 22** — `clean-clone-build`. The target is decided; its effect
    is not measured. The framework moves up three major versions, so code
    and tests may need changes, and whether the Karma setup still works
    there is (to confirm). Study risks 1 to 3 on version 22.

## Not decided here
The new site's structure, its language mechanism, its page addresses and
the way pages are generated belong to the Feature Briefs. A choice that
changes this document comes back to it.
