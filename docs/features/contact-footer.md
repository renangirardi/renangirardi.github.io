# Contact footer

## Context
The Quest Brief makes LinkedIn the only contact channel, reachable from the footer of every page,
and says that contact is not a page of its own. This entry replaces the footer, removes the contact
page and points every "Contact" to the footer. It touches `shared/` (footer, header), the Projects
page, the route table and the interface texts.

## Scope

### Footer
`app-footer`, on every page, in this order. `{year}` is the current year, as today.

| Part | English | Portuguese |
|---|---|---|
| Heading (`h2`) | Want to talk about work or ideas? | Quer falar de trabalho ou trocar ideias? |
| Link (`a`) | Message me on LinkedIn | Me escreva no LinkedIn |
| Line (`p`) | © {year} Renan Girardi. Porto Alegre, Brazil. | the same, with "Brasil" |
| Drawing (`img`) | decoration: `alt=""` | the same |

- The link leads to `https://www.linkedin.com/in/renan-girardi-freitas-6603b01a1/`, in a new tab, as
  today, with `rel="noopener"`.
- There is one `<footer>`, with `id="contact"`.
- The drawing is `public/assets/images/tentacles-footer.svg`, copied from
  `/mnt/project-files/proposta-visual/assets/deep-footer.svg` (39,303 bytes, `viewBox` 580 by 320).
- The logo, the name in an `h1`, the LinkedIn icon, the divider and "All Rights Reserved" go.

### Look
In px. Colors are tokens. Checked in a simulation on the built site.

| Part | Values |
|---|---|
| Background | `footer`, edge to edge; `max(5vw, 20px)` inside at the sides |
| Column | at most 1200, centered; 88 above, 0 below |
| Its layout | flex, wraps, `align-items: flex-end`, `space-between`, gap 40 by 48 (rows, columns) |
| Text side | `flex: 1 1 380px`, `min-width: 0`; column, 24 apart, left; 72 below |
| Heading | `clamp(32px, 4.4vw, 52px)`, line 1.05, weight 800, -0.02em, balanced, `textStrong` |
| Link | at least 48 high, 0 by 22 inside, radius 8, border of 2; as wide as its text |
| | `primary` fill and border; text 16, line 24, weight 700, `onPrimary`, no underline |
| Link on hover | `primaryHover` fill and border, as in `app-button`; the text stays `onPrimary` |
| Line | 24 more above; 15, line 1.5, `textMuted` |
| Drawing | `flex: 0 1 480px`, at most 480 wide, opacity 0.72; touches the end of the page |

The drawing has `width` and `height` attributes, so nothing moves when it arrives. No token is
added, and every color pair here already has a contrast row.

| Window width | Footer height | Drawing |
|---|---|---|
| 1280 | 412 | 480 by 265, at the right |
| 768 | 643 | below the text |
| 375 | 628 | 335 by 185, below the text |

### "Contact" in the header
The desktop button and the mobile menu's link keep their labels, and both:
- are links to the page being shown, with its query string and `#contact`. On `/pt/about?x=1` the
  address is `/pt/about?x=1#contact`;
- bring the footer into view at once, with no reload and no animation, and without drawing the page
  again. A second click, after scrolling back up, does the same;
- move the focus, so that the next Tab reaches the LinkedIn link. The footer may take the focus
  (`tabindex="-1"`), but is not a Tab stop and shows no outline of its own.

"In view" means that the top of the footer is at the top of the window, or, where the footer is
shorter than the window, that the page is scrolled to its end.

The mobile menu closes. The desktop one keeps the size and colors it has today, hover included, and
becomes one Tab stop.

### Addresses
- **`/contact`** forwards to Home with the footer in view, at `/#contact`. It keeps its files, so it
  still answers 200, and it leaves no entry in the browser history, like the other forwards.
- **`/pt/contact`** goes, with no forward: it was never published.
- **Any page opened with `#contact`** shows its footer. The language link needs this, because it
  keeps the fragment and reloads the page.
- The footer stays in view when images or content above it arrive late.

### Constraints
The mechanism is otherwise free:
- The texts go in `INTERFACE_TEXTS`.
- `index.html` has `<base href="/">`, so a plain `href="#contact"` leads to Home from any page.
- A text `redirectTo: '/#contact'` loses the query string (read in Angular Router 22.3.4). A
  function that builds the address can keep it. `npm run build` reads `app.routes.ts` with its
  imports empty, so nothing imported may be used while the file loads.
- `app.config.ts` restores scroll positions but does not scroll to fragments.

### Removed
- `src/app/features/pages/contact/` (4 files), and with it LinkedIn's script and badge.
- `src/app/shared/components/loading-indicator/` (4 files): only the contact page uses it.
- The Projects page's last block, "Would you like to get in touch…" (`portfolio.component.html`,
  lines 44-49), and its import. `app-next-page` stays, for About and the Résumé.
- `titleContact` and the old text of `footerLine`, in `interface-texts.ts`.
- `src/styles.css`, lines 249-261: the `.contact-page` rules.

## Out of scope
- `site-header`: the new top bar and mobile menu. It takes over the "Contact" behavior above. Until
  then, the menu's other links still reload the page and the header keeps its `h1`.
- `not-found-page`: unknown addresses, `/pt/contact` and `.html` addresses.
- `steady-pages`: dimensions for the images of other pages, and the fade-in.
- Translating the next-page blocks of About and the Résumé: they stay in English, as today.
- An e-mail address, a contact form, or any statement about availability. Deploying: `/quest-ship`.

## Acceptance criteria
1. **Footer.** Every page, in both languages, shows the texts above, exactly and in that order, when
   opened directly and after changing language without a reload. There is one `<footer>`, with
   `id="contact"`, one `h2`, no `h1`, one link (address, new tab and `rel` as above) and one image,
   which loads and has `alt=""`, `width` and `height`. Its texts have the page's `lang`. Nothing in
   it is animated, and the site adds no script from another host.
2. **"Contact" in the header.** On each kind of page, in both languages, the desktop and mobile
   links do what Scope says: address, footer in view, same page still there, focus, second click,
   and mobile menu closed with its overlay gone. Back returns to the address without `#contact`.
   After the click, the language link leads to the other language's page with `#contact`.
3. **Addresses.** `/contact` and `/contact/` end at `/#contact`, on Home, with the footer in view.
   `/contact?a=1&a=2#b` ends at `/?a=1&a=2#contact`. One Back returns to the page before.
   `/contact` is listed among the addresses that get files; `/pt/contact` is not, and matches no
   route. No page is missing in one language. `/about#contact` and `/pt/about#contact`, opened
   directly, show the footer, also when an image above it gets its height later.
4. **Projects page.** `/projects` and `/pt/projects` end with the project grid, then the footer.
   About and the Résumé keep their next-page blocks.
5. **Built site, checked by an agent.** After `npm run build`, in a browser, on `/`, `/about`,
   `/resume`, `/projects`, `/projects/pantry-planner` and the same under `/pt`, at 1280x800,
   768x1024, 375x667 and 320x568:
   - Sizes, colors and order match the Look tables. The footer adds no sideways scroll, also with
     text at 200%, and no text is cut or overlaps.
   - Each text has at least 4.5:1, or 3:1 if large. The link's focus outline shows whole.
   - Criteria 2 and 3 hold with real clicks and key presses, with images loading slowly.
   - No request goes to `linkedin.com`. `/contact` answers 200 from a plain static server.
   - The rest of each page, and the header, look as before.

   The result and the screenshots are reported at the Checkpoint; it is not a permanent test.
6. **Checks and documents.** `npm run typecheck`, `npm run check-code`, `npm run build`,
   `npm run check:pages`, `npm run check:markdown` and the full suite exit with 0. Everything under
   "Removed" is gone, and a search finds no use of it. These are updated:
   - `docs/architecture.md`: lines 86-87 (the mobile "Contact" does not reload), 122-125 (two
     places, not three) and 150-154 (`/contact` is settled).
   - `docs/codemap.md`: lines 4, 27 (header, if it no longer uses `button`), 30, 39, 41, 67-73
     (`/contact` becomes a forward, `/pt/contact` goes) and 76.
   - `docs/accessibility.md`: line 23 (the badge is gone) and the results of criterion 5.
   - `docs/conformance.md`: notes 13 (size of `src/styles.css`), 28, 31 and 32, the parts of this
     entry, now done.
   - `docs/feature-backlog.md`: `site-navigation` and `contact-page` say what replaced them, and
     `site-header` names the "Contact" behavior it takes over.
   - `guilds/stack/ui.md`, lines 64 and 68-69: edited by the orchestrator, not by Artificer.

   `README.md` names none of this and does not change.

### Existing tests
Baseline: 1105 passing, 0 failing (2026-12-30, on a7f5834). In `src/app/` unless a path is given:

- **`contact.component.spec.ts`**: its 3 tests of the page (lines 6-54) go with it. "Network guard
  on added scripts" (lines 56-71) moves unchanged to `src/testing/network-guard.spec.ts`.
- **`loading-indicator.component.spec.ts`** (1 test): deleted with its component.
- **`src/testing/mount-app.ts`**, lines 9 and 24-25: the import and spy of `ContactComponent` go.
- **`footer.component.spec.ts`**, lines 36-47: the logo and name are gone; the new heading, link and
  drawing are asserted instead. The footer color (lines 49-55) stays asserted.
- **`portfolio.component.spec.ts`**, lines 13 and 136-149: the next-page block is gone. A test
  asserts that the page has none.
- **`app.component.spec.ts`**, lines 97-101: "Contact" is a link and leads to
  `/projects/pantry-planner#contact`. Line 115: the mobile link has the same address.
- **`app.routes.spec.ts`**:
  - Lines 19 and 135: the page is gone. Line 104: three inner pages; `/contact` is still asserted as
    listed, among the old addresses (line 107).
  - Lines 27-33: `/contact` joins the forwards. Lines 60-73 and 222-233: its fragment is always
    `#contact`, and its page is Home. Lines 254-262: Home counts as a page that exists. The other
    forwards keep every assertion.
- **`app.routes.portuguese.spec.ts`**, lines 26, 37 and 129: rows of `/pt/contact` go. Lines 167-169
  then assert, by themselves, that it has no page and no file.
- **`app.language-link.spec.ts`**, lines 47-48 and 90-91: the rows go; another page takes the place
  of `/contact` in the second. Line 17: the desktop selector asks for `a[lang]` instead of `a`,
  since "Contact" is now a link beside it. Still exactly one is found.
- **`app.texts.spec.ts`**, lines 48-54: the new footer texts. Lines 62 and 67: the rows go.
- **`app.portuguese.spec.ts`**:
  - Lines 9, 21-22 and 101: the page and its spy go. Lines 93 and 121: the new footer line.
  - Line 116: `Contato` is read from the link. Lines 191-193: one more link, and `/pt#contact` is
    also a Portuguese address.
  - Lines 198-209: both "Contact" links lead to `/pt/about#contact`; the desktop one is new there.
  - Lines 221-228: the header has no button any more, the Projects page has none, and `/pt/contact`
    goes. The other buttons stay asserted.

Read, and expected to pass unchanged: `header.component.spec.ts`, `app.config.spec.ts`,
`app.document-language.spec.ts`, `resume-pdf-files.spec.ts` (it reads the footer's first link),
`language.service.spec.ts`, `list-page-addresses.spec.ts`, `translations.spec.ts`, `tokens.spec.ts`,
`look.spec.ts`, and the button and next-page specs. If another assertion fails, stop and report; do
not edit it.

## Edge cases
- **Global link colors**: `a:hover` in `src/styles.css` turns text yellow. On the yellow link it
  would vanish, and on the desktop "Contact" it would change today's look.
- **The visitor scrolls while images still load**: the page does not pull them back to the footer.
- **Unknown address** (the host's 404 page shows the header and footer): "Contact" still brings the
  footer into view, although no route matches. The address may stay as it is.
- **"Contact" opened in a new tab**: the new tab shows the same page with its footer in view.
- **Any other fragment** (`/about#top`, `/about#Contact`, `/about#`): ignored, as today. The page
  opens at its top.
- **Language changed after "Contact"**: the other language opens at the footer, even if the visitor
  had scrolled back up, because the address still has `#contact`.
- **Résumé with the certificates open**: "Contact" leaves the list open.
- **Closing the mobile menu**: it shows while the focus is inside, so the focus must leave it.
- **Footer taller than the window** (320x568, or text at 200%): its top, with the heading, is shown.
- **The drawing does not load**: its space stays, empty; text and link work.
- **The year changes with the page open**: it shows the year in which the page was loaded.

## Open questions / assumptions
Already approved: LinkedIn only, no e-mail and no statement about availability; the texts
(`docs/approved/site-texts.md`, line 37); the design (`docs/approved/design/Main.dc.html`, lines
64-73); contact as a footer; the old `/contact` leading somewhere new; the drawing in the public
repository.

**Approved by the developer on 2026-12-30, after the simulation:**
1. **`/contact` leads to Home's footer.** Set aside: Home from its top, or a page not found.
2. **`/pt/contact` goes with no forward**, because it was never published. Set aside: forward it.
3. **"Contact" stays on the page being shown.** Set aside: always go to Home's footer.
4. **The Projects page's "get in touch" block goes**, since the footer right below says the same.
5. **The logo and name leave the footer**, as in the design. They stay in the header.
6. **The link opens in a new tab**, as today. The design does not say.
7. **The line's color is `textMuted`.** The design's `#a9d8c8` is not a token. Set aside: add one.
8. **The language link keeps `#contact`**, like any fragment. Set aside: drop it, so that the other
   language opens at its top.

**Assumptions**
- The drawing holds a signed record of its origin (C2PA metadata). Read on 2026-12-30: it says
  that Claude provided the file, and holds no personal data. It is copied as it is, like
  `deep-mark.svg` and `abyss-eyes.svg`, already in the repository.
- Kept as one Brief: the footer, the page's removal and the links depend on each other. With only
  one of them, the site would have two contacts, or links that lead nowhere.
