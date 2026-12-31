# Not-found page

## Context
The Quest Brief wants visitors to reach Renan's projects in both languages. Today an unknown address
shows an English header and footer with nothing between them, and an unknown project shows empty
headings. This entry gives both one clear page with two ways out. It touches `app.routes.ts`, a new
page in `features/pages/`, `core/content/`, two functions in `core/utils/` and the build scripts.

## Scope

### Page
One new page, in `src/app/features/pages/not-found/`, between the usual header and footer. There is
no redirect and the address in the bar stays. Its language is that of the address (`/pt/...`).

| Part | English | Portuguese |
|---|---|---|
| `h1` | Page not found | Página não encontrada |
| Paragraph | This address doesn’t exist, or the page has moved. | (below) |
| Main link | Go to the home page | Ir para o início |
| Second link | See projects | Ver projetos |
| Browser tab | Renan Girardi - Page not found | Renan Girardi - Página não encontrada |

The Portuguese paragraph is "Este endereço não existe ou a página mudou de lugar."

The links are real ones (`<a routerLink>`), to Home and Projects in the page's language: `/` and
`/projects`, or `/pt` and `/pt/projects`. The illustration is Home's `abyss-eyes.svg`, decorative
(`alt=""`), with `width="640"` and `height="760"`.

### When it shows
- One `**` route, the last of the table, serves both languages.
- An unknown project (`/projects/nope`, `/pt/projects/nope`) shows it too. The project routes match
  only a name that is exactly a `route` of `PORTFOLIO`; any other falls to `**`.

### Build
- `list-page-addresses` passes over the route whose path is exactly `**`: it gets no file and is
  not missing in a language. Any other path it cannot guess still fails, and so does a `**` route
  with child routes.
- `npm run build` writes `404.html`, identical to `index.html`, so GitHub Pages answers 404 with
  this page whatever version of the deploy tool runs. It says `lang="en"`; the application corrects
  it on starting, as on every page.
- `npm run check:pages` also fails if `404.html` is missing or has the wrong base path or language.

### Look
In px, from the CSS of the simulation on the built site. Colors are tokens.

| Part | Values |
|---|---|
| Section | `overflow: hidden`; `max(5vw, 20px)` inside at the sides |
| Illustration | behind the text, at the section's top, centered |
| Its width | `clamp(480px, 46vw, 620px)`, at most the section's; height in proportion |
| Its fade, top to bottom | clear at 0, full from 22% to 60%, clear from 88% |
| Content | centered column, at most 1200 wide, gap 22 |
| Space around it | `clamp(260px, 26vw, 340px)` above, 96 below |
| `h1` | `clamp(40px, 5.2vw, 64px)`, line height 1.05, weight 800, spacing -0.02em, `textStrong` |
| Paragraph | 19, line height 1.5, at most 46ch, `textSoft`, `text-wrap: pretty` |
| Links | in a row that wraps, centered, gap 12, 8 more above |
| Each link | at least 48 high, 24 inside at the sides, border of 2, radius 8 |
| Its text | 16, line 24, weight 700, no underline |
| Main link | `primary` fill and border, `onPrimary` text; on hover, both in `primaryHover` |
| Second link | no fill, `borderStrong` border, `textStrong` text; on hover, `surfaceRaised` fill |

The text color of a link does not change on hover. The focus outline is the site's. Nothing has a
transition or animation.

Section heights measured in the simulation. References, not limits; nothing scrolls sideways at
these widths or at 667x375:

| Width | Portuguese | English |
|---|---|---|
| 1280 | 624 | 624 |
| 768 | 527 | 527 |
| 375 | 597 | 615 |
| 320 | 657 | 657 |

### Constraints
The mechanism is otherwise free:
- The build loads `app.routes.ts` with its imports stubbed as empty, so nothing imported is read
  while the file loads. The check of the project name (e.g. a `canMatch`) reads the list only on
  navigation, and from `PORTFOLIO`, not through a promise.
- The page's texts are a new set in `core/content/`, listed in `translations.spec.ts`. The tab title
  goes in `INTERFACE_TEXTS`, where `tabTitle` looks for it.
- `app.component.html` wraps the pages in `lang="en"`, so the section has the page's own `lang`.
- `a:hover` in `src/styles.css` changes the text color, and `rem` changes at two widths.
- Text that is enlarged wraps, inside a word if needed, in the links too (as in `resume-download`).
- `ContactService.writeAddress` keeps its branch for no page: see "Edge cases", router syntax. Only
  its comment changes.
- No new token, image or dependency.

## Out of scope
- Redirects for more old addresses, such as `/pt/cv`, and suggestions of similar addresses.
- `project-page`: the project page itself, and its tab title. `projects-page`: the grid.
- `publish-from-github`: pinning or replacing the deploy tool.
- `steady-pages`: reduced motion and image dimensions elsewhere.
- Giving `.html` forms status 404: their files are what makes the direct links work.
- Addresses the router cannot read (see "Edge cases"). Deploying: `/quest-ship`.

## Acceptance criteria
1. **Page.** `/nope`, `/a/b/c`, `/pt/nope`, `/projects/nope` and `/pt/projects/nope` show the
   header, this page and the footer, with the texts, tab title and markup above, one `h1`, and the
   address unchanged. The nearest `lang` of the page's texts, and `<html lang>`, are `en` or
   `pt-BR` by the address. The two links have the addresses above and lead there with no reload.
2. **Known addresses keep their pages.** Every page, project and old address opens as today, in both
   languages, with or without a trailing slash, query string or fragment.
3. **Moving.** Without a reload, going from a known address to an unknown one, between unknown ones
   in different languages, and on to a known one updates page, texts, tab title and `lang`. Back
   returns to each. "Contact" on this page shows the footer, adds `#contact` to the address and does
   not draw the page again; opening `/nope#contact` shows the footer.
4. **Build.** After `npm run build`, `404.html` equals `index.html`, and no other file is added.
   `npm run check:pages` fails, naming `404.html`, when it is missing or has the wrong base or
   language. A path such as `blog/:id` still fails the listing.
5. **Built site, checked by an agent.** After `npm run build`, one script, with pages in parallel,
   to finish in about a minute, uses a static server that behaves as GitHub Pages: `x`, `x.html` or
   `x/index.html` with 200, upper and lower case apart, and anything else `404.html` with 404. It
   opens `/nope`, `/pt/nope`, `/projects/nope` and `/pt/projects/nope` at 1280x800, 768x1024,
   375x667, 320x568 and 667x375, and checks that:
   - The status is 404, and the texts, sizes and colors match the tables. `/about.html` answers 200
     and shows this page.
   - No page scrolls sideways, and nothing is cut or overlaps, also with the section's text at 200%.
   - Against the lightest pixel behind it, each text has at least 4.5:1 (3:1 if large). The second
     link's border has 3:1.
   - Tab goes from the language link to the main link, the second link and the footer's link. Each
     focus outline shows whole, and Enter follows both links.
   - Reload shows the same page with status 404. From the page, a link and then Back return to it.
   - Nothing moves when the illustration arrives, and the console shows no application error.

   The result and some screenshots are reported at the Checkpoint; it is not a permanent test.
6. **Checks and documents.** `npm run typecheck`, `npm run check-code`, `npm run format:check`,
   `npm run build`, `npm run check:pages`, `npm run check:markdown` and `npm run test:ci` exit with
   0. These are updated:
   - `docs/architecture.md`: lines 84-85 (unknown addresses and projects) and risk 1, lines 114-123,
     now settled, with `404.html` written by the build.
   - `docs/codemap.md`: line 4; a row for `pages/not-found/` after line 37; line 51 if its text no
     longer holds; the `**` route after line 72.
   - `docs/accessibility.md`: the results of criterion 5, after line 139.
   - `docs/quest-brief.md`: lines 88-89, "Fixed by `not-found-page`", as line 86 does.
   - `docs/feature-backlog.md`: this entry.
   - `guilds/stack/ship.md`, edited by the orchestrator, not by Artificer: lines 82-90, `404.html`
     and what an unknown address shows.
   - Read, and still true: `README.md`, `docs/conformance.md`, `guilds/stack/build.md`,
     `guilds/stack/ui.md` and `guilds/stack/test.md`.

### Existing tests
Baseline: 1328 passing, 0 failing (2026-12-31, on 388a865). These change, in `src/app/`:

- **`app.routes.spec.ts`**:
  - Lines 84-88 and 273-277: the address is no longer rejected. It stays, is not forwarded, and its
    route is `**`.
  - Lines 117-122: the filter also leaves out `**`, which has no fixed address. Every other path
    must still be listed.
  - Lines 280-287 stay asserted, and gain that the route is `**`.
- **`app.routes.portuguese.spec.ts`**:
  - Lines 168-173: each address, instead of being rejected, stays and has the route `**`. Lines
    175-183 (no file for it) stay.
  - Lines 186-200: the three rows have the route `**` and no `route` parameter. That the address
    stays is still asserted.
- **`app.contact.spec.ts`**, lines 194-204: at `/nope` a page is now drawn. `/nope` and `/pt/nope`
  become rows of the table on lines 38-57. The test itself stays, with every assertion, at
  `/nope(a:b)`, which still has no page.
- **`app.language-link.spec.ts`**:
  - Lines 90-98: the navigation succeeds, the address is `/nope` and the link leads to `/pt/nope`.
  - Lines 52-59: the spy and its comment go, for the project page no longer opens. The rows of
    line 28 and all their assertions stay.
- **`app.header.spec.ts`**, lines 99-102 and 256-259: the spies go, for the same reason. What lines
  106, 263 and 316-321 assert stays.
- **`app.texts.spec.ts`**, lines 33-42 and 168-177: `/nope` and `/pt/nope` are added, the second
  wholly in `pt-BR`. Nothing asserted today changes.
- **`core/utils/list-page-addresses/list-page-addresses.spec.ts`**:
  - Line 59 goes: `**` is now passed over, in both functions, which new tests assert. `pt/**` takes
    its place among the paths that fail.
  - Lines 176-180: the same assertion, with `blog/:id`.
- **`core/utils/find-page-file-problems/find-page-file-problems.spec.ts`**: lines 7-17 gain
  `404.html`, in English, in the order the function reports it; so the tests of lines 30-34 and
  87-91 cover it. Lines 36-43 gain a row for it. The rest stays.
- **`core/content/translations.spec.ts`**: lines 4-16 and 20-34 gain the new set. The assertion
  stays.
- **`../testing/start-app.ts`**: comments on lines 49 and 56 only. The failure they wait for now
  happens only at an address such as `/nope(a:b)`.

Read, and expected to pass unchanged: `app.document-language.spec.ts` and `app.component.spec.ts`
(they put blank pages on every route, `**` included), `app.portuguese.spec.ts`,
`app.contact-addresses.spec.ts`, `app.footer.spec.ts`, `contact.service.spec.ts`,
`portfolio-item.component.spec.ts` and `testing/mount-app.ts`. If another assertion fails, stop and
report; do not edit it.

## Edge cases
Router behavior here was read in the code of `@angular/router` 22.3.4, not seen in a browser.

- **Old addresses under `/pt`** (`/pt/cv`): this page, in Portuguese. They never existed.
- **Look-alikes**: `/ptx` and `/PT` show it in English, `/pt/pt` in Portuguese.
  `/projects/This-Site` is an unknown project: names match exactly.
- **More parts after a project** (`/projects/this-site/x`): this page.
- **`.html` forms** (`/about.html`): status 200, because the file exists, and this page. `/pt.html`
  shows it in English, because the first part of the address is not `pt`. `/404.html` shows it too.
- **Trailing slash** (`/nope/`): this page, and the slash leaves the address bar, as on every page.
- **Query string and fragment**: absent, empty, unknown or repeated values change nothing. They stay
  in the address and in the language link; the two ways out do not carry them.
- **Language link**: `/nope` leads to `/pt/nope` and back, still not found. It reloads, as today.
- **Header marks**: "Projects" is marked `true` on `/projects/nope`, as today. No link is marked on
  other unknown addresses.
- **Broken percent sign** (`/100%`, `/pt/%zz`, or in the query string or fragment): the router
  cannot decode it and opens Home, in English, at `/`. This stays as today: the visitor sees a
  whole page. The static server of criterion 5 must not stop on such an address.
- **Router syntax** (`/nope(a:b)`): parentheses with a colon ask for a second outlet, which the site
  does not have. The router rejects the address even with `**`, so it still shows only header and
  footer. No link leads there.
- **Tab title of a project** reached with Back or Forward, within the application, from this page:
  project pages set no title, so this page's stays. `project-page` owns that known defect.
- **The illustration does not load**: the text and links stay in place, on the page's background.

## Open questions / assumptions

**For the developer**, each written above as proposed:
1. **The texts**, in both languages, tab title included.
2. **Home's illustration, reused**, slightly smaller. Set aside: a new drawing, or text alone.
3. **Two ways out**, Home and Projects. Set aside: Home alone, or adding the Résumé.

**Assumptions**
- The two kinds of address above that do not reach this page (broken percent sign, router syntax)
  stay as they are. Set aside: replacing the router's address reader, for addresses nobody links to.
- The deploy tool may write its own `404.html` over the build's. Both are copies of `index.html`, so
  nothing changes. The tool is not installed here, so this was not checked.
- This page is not a sixth kind of page in the Quest Brief's Scope: nothing links to it.
- One Artificer pass: one page, one route, six criteria, no new `/lib` module.
