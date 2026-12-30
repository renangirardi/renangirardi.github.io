# Site header

## Context
The Quest Brief asks for a language button at the top of every page. This entry replaces the header
and its mobile menu with the approved top bar, one menu for every width. It touches `shared/`
(header), the interface texts and the tokens.

## Scope

### Bar
`app-header`, on every page: one `<header>` with the logo link and one `<nav>` holding a list, in
this order. There is no hamburger, overlay or animation, and the bar scrolls away with the page.

| Part | English | Portuguese | Leads to |
|---|---|---|---|
| Logo and name | Renan Girardi | Renan Girardi | Home |
| Link | Projects | Projetos | `/projects` |
| Link | Résumé | Currículo | `/resume` |
| Link | About | Sobre | `/about` |
| Link | Contact | Contato | the footer of the page shown |
| Language link | PT | EN | the page shown, in the other language |

- Addresses follow the page's language (`/pt/projects`). All links but the language link navigate
  inside the application, with no reload.
- The name is no longer an `h1`: every page has its own, project pages included.
- **"Contact"** does exactly what `docs/features/contact-footer.md` says ("Contact" in the header),
  through `ContactService`.
- **The language link** is still an ordinary `<a>` that reloads. It keeps the query string and
  fragment, and has the `lang` of the other language. Its `aria-label`, in that language, is
  "PT: ver em português" on English pages and "EN: view in English" on Portuguese ones.
- **Current page**: its link is underlined and has `aria-current="page"`. On a project's page,
  Projects is underlined with `aria-current="true"`. The logo, "Contact" and the language link are
  never marked.

### Look
In px. Colors are tokens. Measured in a simulation on the built site.

| Part | Values |
|---|---|
| Background | `background`, edge to edge; `max(5vw, 20px)` inside at the sides |
| Column | at most 1200, centered; 18 above and below, 10 up to 480 wide |
| Its layout | flex, wraps, centered vertically, `space-between`, gap 4 by 32 (rows, columns) |
| Logo link | `deep-mark.svg` 40 by 40, `alt=""`; gap 12; at least 44 high |
| Name | 19, line 24, weight 800, `textStrong` |
| Menu | flex, wraps, gap 0 by `clamp(12px, 2vw, 26px)` |
| Menu up to 480 wide | takes the full row, `space-between`, gap 0 by 8 |
| Links | 16, line 24, weight 500, `textStrong`, no underline; at least 44 high |
| Current page, and hover | underline of 2, `primary`; the text stays `textStrong`, unmoved |
| Language link | at least 44 by 44, 0 by 10 inside, border of 2 `borderControl`, radius 8 |
| | 15, weight 700, `textStrong`; on hover, `surfaceRaised` fill and no underline |

| Window width | Header height | Today | Menu |
|---|---|---|---|
| 1280 | 80 | 136 | beside the logo |
| 768 | 80 | 113 | beside the logo |
| 375 and 360 | 112 | 113 | one row, below the logo |
| 320 | 156 | 131 | two rows, below the logo |

### Constraints
The mechanism is otherwise free:
- Texts go in `INTERFACE_TEXTS`. Only the header reads the `menu...` and `languageLink` keys; the
  tab titles have their own.
- `routerLinkActive` in exact mode also compares the query string, so `/about?x=1` would lose its
  mark, and `ariaCurrentWhenActive` writes the same value on a page and on its children.
- `a:hover` in `src/styles.css` turns text yellow, and `rem` changes at two widths.
- The logo link keeps the class `header__link`, which tests use.
- No new token or dependency. Every color pair here already has a contrast row.

### Removed
- The mobile menu: its template, styles and methods, and the header's two icons. Material Symbols
  stays, because `image-slider` uses it.
- The token `menuOverlay` (`src/styles/tokens.ts`, line 30), whose only use is the menu's overlay.
  It has no contrast row.

## Out of scope
- Tab titles and page headings ("Portfolio", "Curriculum vitæ", "About me"), and the buttons with
  those names: `projects-page`, `project-page`, `about-page` and later Résumé work.
- `not-found-page`: unknown addresses and unknown projects. `steady-pages`: the Résumé's 3 px of
  sideways scroll at 320, and reduced motion elsewhere.
- `language-alternates`: `hreflang`.
- A link to the résumé PDF in the bar, a bar that stays on screen, and changing language without a
  reload. Deploying: `/quest-ship`.

## Acceptance criteria
1. **Bar.** Every page, in both languages, shows the texts above, exactly and in that order, when
   opened directly and after changing language without a reload. There is one `<header>` with one
   `<nav>`, a list of five links, no `h1` and no button. Each kind of page has exactly one `h1`. The
   bar's texts have the page's `lang`; the language link has the other one, and its `aria-label`.
2. **Links.** The logo, Projects, Résumé and About lead to the addresses above in the page's
   language, by click and with Enter, with no reload. The language link leads to the same page in
   the other language, with query string and fragment, and reloads. "Contact" keeps every behavior
   asserted today in `app.contact.spec.ts`, except closing the mobile menu.
3. **Current page.** On `/projects`, `/resume`, `/about` and the same under `/pt`, only that page's
   link has `aria-current`, with `page`. On a project's page only Projects has it, with `true`. On
   Home no link has it. A query string or fragment changes nothing, and the mark follows
   navigation and Back. The marked link is underlined, and the others are not, except on hover.
4. **Built site, checked by an agent.** After `npm run build`, one script opens Home, `/about`,
   `/resume`, `/projects`, `/projects/pantry-planner` and the same under `/pt`, at 1280, 768, 375,
   360 and 320 wide. It runs pages in parallel, to finish in about a minute. It checks that:
   - Sizes, colors and order match the Look tables, and there is one header.
   - No page scrolls sideways more than today (only the Résumé does, 3 px at 320). With the bar's
     text at 200%, nothing in it is cut or overlaps.
   - Each text has at least 4.5:1; the underline and the language link's border have 3:1.
   - Tab goes through the logo, the four links and the language link, in that order, and then to the
     page. Each focus outline shows whole.
   - Criteria 2 and 3 hold with real clicks.
   - The buttons in Home's opening are not lower than today, except at 320, where they move down
     25 px.

   The result and some screenshots are reported at the Checkpoint; it is not a permanent test.
5. **Checks and documents.** `npm run typecheck`, `npm run check-code`, `npm run build`,
   `npm run check:pages`, `npm run check:markdown` and the full suite exit with 0. A search finds no
   use of what is under "Removed". These are updated:
   - `docs/architecture.md`, lines 86-90: one menu, which navigates inside the application; only the
     language link reloads.
   - `docs/codemap.md`: line 4. Line 28, if the header's dependencies change.
   - `docs/accessibility.md`: the results of criterion 4, and lines 107-108 (no closed menu in the
     Tab order). Lines 117-118 stay, for the other entries of notes 27 and 28.
   - `docs/conformance.md`, notes 27 and 28 (lines 125-127): the part of this entry, now done.
   - `docs/feature-backlog.md`: this entry, and `site-navigation` ("replaced", not "replaces").
   - `guilds/stack/ui.md`: lines 59-60 (the mobile menu) and 64 (the `h1`) go. Edited by the
     orchestrator, not by Artificer.

### Existing tests
Baseline: 1191 passing, 0 failing (2026-12-30, on ff0cd1c). In `src/app/`. Where a test runs once
for the desktop menu and once for the mobile one, it now runs once, on the only menu. Selectors
change to match; what they check stays, except:

- **`shared/components/header/header.component.spec.ts`**: lines 58-102, the mobile menu's 4 tests,
  go, with the import on line 5. The logo and the links' look (lines 38-56) stay asserted.
- **`app.component.spec.ts`**:
  - Lines 27-34: with no page inside, the app has no `h1` now. The name is read from the logo link.
  - Lines 83-87: the labels become Projects, Résumé and About, with the same addresses.
  - Lines 112-125: the mobile links go. "Contact" and the logo (lines 97-110) stay asserted.
- **`app.contact.spec.ts`**:
  - Lines 7-12: one menu. This halves the tests at lines 63-83, 85-109, 164-177 and 223-235.
  - Lines 78, 139, 198 and 212: selectors only.
  - Lines 146-162, closing the mobile menu: deleted.
- **`app.language-link.spec.ts`**:
  - Lines 15-34: exactly one link. Lines 31, 39-57, 73 and 80-161: "PT" and "EN" replace
    "Português" and "English". Every destination and `lang` stays.
  - Lines 120-147: one menu; that it is an ordinary link stays asserted.
- **`app.portuguese.spec.ts`**:
  - Lines 89 and 111-118: Projetos, Currículo, Sobre, Contato, once.
  - Lines 178-182: one text, "EN". Line 190: at least 5 links. Line 192: one language link.
  - Lines 196-208: `/pt`, `/pt/projects`, `/pt/resume`, `/pt/about`, `/pt/about#contact`, `/about`.
- **`app.texts.spec.ts`**: lines 14-47, the new texts, once, with no icon names. Line 169: "PT" and
  "EN". Line 176: the filter of icon names goes. The titles (lines 62-71) stay as they are.

Read, and expected to pass unchanged: `tokens.spec.ts`, `translations.spec.ts`,
`contact.service.spec.ts`, `language.service.spec.ts`, `app.footer.spec.ts`, `app.routes.spec.ts`,
`look.spec.ts`, and the specs of the pages. If another assertion fails, stop and report; do not
edit it.

## Edge cases
- **Unknown address** (`/nope`): the bar shows, no link is marked, and "Contact" and the language
  link work as today.
- **Unknown project** (`/projects/nope`): Projects is marked `true`. Like an unknown address, this
  page has no `h1` once the header's goes, until `not-found-page`.
- **Old addresses** (`/cv`): the page they forward to is marked.
- **Click on the current page's link**: stays on the page, with no reload.
- **Click with Ctrl, Cmd, Shift or Alt**: left to the browser, on every link.
- **Between 481 and about 600 px, or with larger text**: the menu may drop below the logo, aligned
  left. No height is fixed, so the bar grows.
- **The logo does not load**: its space stays, and the name still leads to Home.

## Open questions / assumptions
**Approved by the developer on 2026-12-30, after the simulation:**
1. **English labels**: Projects, Résumé and About, as in the design, replace Portfolio, Curriculum
   vitæ and About me. Until their entries, the pages keep the old names as headings.
2. **"PT" and "EN"** replace the approved "Português" and "English". The design shows PT. Set aside:
   the full words, which take more room on phones.
3. **No hamburger on phones**: the links are always in sight, as in the design.
4. **Underline on the current page**, and on hover. The design has neither.
5. **Two rows of links at 320 px**, which make the header 156 high. Set aside: smaller text there.

**Assumptions**
- The menu's smallest gap is 12, not the design's 14.
- The language link is a link, not the design's `<button>`, because it leads to an address. Its fill
  on hover is that of today's "Contact"; the design does not say.
- The bar's links are 44 high, as in the design, below the 48 of the site's buttons.
- The `<nav>` has no label: it is the only one on the page.
- Kept as one Brief: it is one component, and half of it would leave two menus.
