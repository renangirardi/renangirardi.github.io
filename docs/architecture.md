# Architecture

> The project as it is, documented by Loremaster in `/quest-adopt` on
> 2026-12-29, from the code at commit fa5991d. It is not the design of the
> new site. Modules and their dependencies: `docs/codemap.md`. Tools and
> commands: `guilds/stack/`. Deviations: `docs/conformance.md`.

## Overview
A single-page application that runs entirely in the visitor's browser.
There is no server, no login and no user input beyond navigation and one
button that shows more certificates. The build produces static files, which
GitHub Pages serves.

## Stack
| Part | Today | Reason |
|---|---|---|
| Framework | Angular 22, standalone components, `zone.js` | Angular kept by the Brief |
| Build tools | `@angular/cli` and `@angular/build` 22 | matches the framework |
| Language | TypeScript 6.0, `strict` | the line Angular 22 accepts |
| Styling | plain CSS per component; tokens | own components instead of a UI library (README) |
| Icons | `simple-icons`, Material Symbols from Google | reason not recorded |
| Tests | Karma and Jasmine | reason not recorded |
| Host | GitHub Pages | kept by the Brief, at the same address |

The Quest's `stack` is `custom`: Angular on GitHub Pages is a deviation from
the Architecture Guild default, accepted with the host's limits in
[ADR 0001](adr/0001-angular-on-github-pages.md).

**The framework and the build tools are on the same major version, 22**, so
`npm ci` needs no flags. At adoption the build tools were on 21, the
framework on 19 and nothing installed (`docs/conformance.md`, "Before").
`clean-clone-build` moved both to 22.

## Persistence
**No database, and none is needed**: the site stores nothing about its
visitors. It reads content only.

- Projects and gallery images are two TypeScript files in
  `src/app/core/content/`, each typed with its model, so the build checks every
  entry. Git is the only store.
- The summary, skills, experience, degrees and certificates of the Résumé are
  each a set of texts in two languages in the same folder, with its own type.
  Their components read them directly, with no service. The script that
  writes the résumé PDF reads the same sets.
- They are built into the application: the site makes no request for its
  content, and a content change needs a new deploy.
- The content services in `src/app/core/services/` read these files and keep
  returning promises. Each call returns a new deep copy, so a consumer may
  change what it receives.
- Until `content-in-repository`, the content was in GitHub Gists, fetched in
  the visitor's browser.

## Modules
Three layers, as the README describes them:

- `src/app/core/` — content types, the site content, content services
  and small functions. The interface texts are in `core/content/`, with
  the site content. Imports nothing from the other two.
  `core/services/` also holds the page-language service, whose rule is in
  `core/utils/page-language/`.
- `src/app/shared/` — visual components without a page of their own.
  Imports from `core/`. The image gallery asks a service for its own
  data and follows the page's language, so it is not a purely visual component.
- `src/app/features/` — the pages, and blocks used by several pages.
  Imports from `core/` and `shared/`. No page imports another page.

Reason for the split, from the README: clear boundaries and room to grow.
No circular import was found by reading the imports; no tool checks it.

### Pure logic
The folder the Guilds call `/lib` is `src/app/core/utils/`, with the types
in `src/app/core/models/`. It holds little: most of the logic there is sits
inside components (`docs/conformance.md`, row 6). The role of
each sub-folder of `core/` is in [ADR 0002](adr/0002-roles-inside-core.md).

### Behavior worth knowing
- Angular 22's defaults, no `zone.js` and OnPush, are not used:
  `app.config.ts` turns `zone.js` change detection on, and every component
  the site uses declares `ChangeDetectionStrategy.Eager`. A new component
  needs it too, or data that arrives later may not show.
- Pages are loaded together: no route is lazy-loaded. Reason not recorded.
- Each component with content from a service asks for it when it is created,
  with no cache.
- An unknown address, an unknown project among them, shows the not-found
  page: the last route, `**`. The project routes match known names only.
  Two exceptions: router syntax, such as `/nope(a:b)`, shows only header and
  footer, and a broken percent sign, such as `/100%`, opens Home. In both, the
  address becomes `/`.
- The header's one menu, for every width, navigates inside the application;
  only the language link loads the page again from the server. "Contact"
  brings the footer of the page shown into view
  (`core/services/contact.service.ts`). The same happens on any page opened
  with `#contact`.
- The production build warns at 1 MB of initial files and fails at 2 MB. The
  icon component picks icons by name at runtime from those it imports by name
  from `simple-icons`: the whole package would not fit.

## Publishing
`npm run build` writes static files, the two résumé PDFs among them
([ADR 0006](adr/0006-resume-pdf-written-before-each-build.md)), and
`npm run deploy` publishes them
from the developer's machine. A CI on GitHub Actions
(`.github/workflows/ci.yml`) checks every pull request and push to `main`; it
publishes nothing. Detail: `guilds/stack/ship.md`.

- Merging to `main` publishes nothing: production changes only when the
  deploy command runs.
- GitHub Pages runs no code of ours: no server-side logic, redirects,
  health route or runtime logs. Accepted in ADR 0001.
- Direction, not built yet: publish from CI, started by hand, so that each
  deploy matches a commit.

## Extensibility risks
Places where the current structure may not hold once a backlog entry is
detailed. They name the decision to take, not the answer.

1. **Direct links on a static host** — settled by `not-found-page`.
   GitHub Pages answers 200 only for files that exist, so `npm run build`
   copies the application shell to the files of each page address
   (`scripts/write-page-files.mjs`; a route whose addresses it cannot list,
   or a page in one language only, fails the build or the test suite; `**`
   gets none). It also writes it to `404.html`, so an unknown address shows
   the not-found page with status 404. The `.html` forms of the page files
   answer 200, because the files exist, and show that page too.
2. **Generating pages at build time** — `language-alternates`.
   Angular's package for this (`@angular/ssr`) is not installed. One place
   uses browser-only features while a component starts, and would fail
   outside a browser: the project list.
3. **Two languages under `/pt`** — `bilingual-texts`, and every entry with
   text. Settled: one build, the addresses under `/pt`, the language decided by
   the address alone, and links and `<html lang>` that follow it
   ([ADR 0003](adr/0003-language-from-the-address.md)); the format of texts in two
   languages ([ADR 0004](adr/0004-texts-in-two-languages.md)), and the menu,
   footer and tab titles written in it. All of Home is translated and marked
   with the page's language, and so are the summary, skills, experience,
   degrees and certificates of the Résumé, and all of About.
   Left: the other page texts, still in English and marked `en`
   (`app.component.html`).
4. **Content format** — `bilingual-texts`, `project-page`.
   The format gives one text in two languages one type, usable in interface
   texts and content files, with a check for a missing or empty side. The types
   of `core/models/` still hold one language, but for the gallery images, whose
   texts hold two, and dates are free text
   (`year: string`). Jobs, degrees and certificates are settled: the sets of
   texts of the Résumé, with lists and periods as texts. The entries that
   translate content still decide the shape of projects in two languages.
5. **Content read through asynchronous services** — every entry that adds a
   page. The content is already in the application, but each consumer of a
   service still waits for a promise. The Résumé's sections do not. Making the
   services synchronous changes all pages and their tests.
6. **Project fields** — `project-page`, `project-code-links`.
   `PortfolioItem` has a description and a list of features, with no fields
   for problem, role, hardest part or result, and `links` has no labels.
   Items without code, images or both must be valid.
7. **Old addresses** — settled by `new-addresses` and `contact-footer`. The old addresses of
   the pages that moved are forwarded by the application: a redirect for each in
   `src/app/app.routes.ts`, which keeps the query string and fragment and
   leaves no history entry. The host has no redirects, so each old address
   also gets its own files (`scripts/write-page-files.mjs`). `/contact`, now
   the footer of every page, forwards to Home's (`/#contact`).
8. **Résumé PDF** — settled by `resume-pdf`
   ([ADR 0006](adr/0006-resume-pdf-written-before-each-build.md)): the PDF and
   the page read the same sets of texts. Left: the files have two pages, and a
   longer text fails the build.
9. **Design tokens** — settled by `visual-identity`
   ([ADR 0005](adr/0005-design-tokens-and-font.md)). `src/styles/tokens.ts` is
   the only source; `scripts/write-token-css.mjs` writes it as CSS variables and
   `@font-face` rules before start, build and test, and `npm run check-code`
   rejects a color or font written elsewhere. Left: spacing, sizes and radii in
   the current pages, for the entries that replace them.

## Not decided here
The new site's structure and the way pages are generated belong to the
Feature Briefs. A choice that changes this document comes back to it.
