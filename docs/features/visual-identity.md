# Visual identity

## Context
The Quest Brief asks for one dark theme with Cthulhu as the visual identity. This first slice of two
gives every current page the approved colors, font, buttons and logo, so that the entries that
replace each page start from a shared look. `steady-pages` is the second slice.

## Scope
**Colors.** One TypeScript token file, in the shape the UX/Frontend Guild asks for, is the only
source. Its values reach the CSS as variables. The approved values:

| Use | Value |
|---|---|
| Page background | `#030d10` |
| Surfaces; warm surface; footer | `#0a2227`, `#0b2b30`; `#1a1812`; `#020809` |
| Text; strong text (headings, menu, outlined buttons) | `#eaf4f1`; `#ffffff` |
| Softer text; muted text | `#d5e6e2`; `#9dbab5` |
| Accent; accent on hover; text on either | `#f6cb45`; `#ffe08a`; `#061f24` |
| Borders of controls and tags | `#4f8a86`, `#3f8f8a` |
| Dividers, decoration only | `#14363b` |

Colors the design lacks, such as the logo tiles and the layer over project images, are also tokens.

- **Every current page and state**, in both languages: Home, About, Résumé, Projects, both project
  pages and Contact; the open mobile menu, an enlarged gallery image, and project cards on hover.
- **Font.** Schibsted Grotesk, then `system-ui, sans-serif`. Its files and its license (SIL OFL) are
  in this repository and served by the site. Epilogue, Poppins and Rubik are no longer requested.
  Headings have weight 800 or 900 and tight letter spacing; their sizes stay close to today's.
- **Buttons** (`app-button`). At least 48 px high, radius 8 px, 16 px bold text, no forced capitals.
  `primary` is yellow with dark text. `secondary` and `tertiary` are outlined, on `#030d10` or
  transparent. The names and sizes accepted by the component stay.
- **Links and focus.** Links inside texts are yellow and underlined; menu links are light.
  Certificate titles are white with a yellow underline. Whatever receives keyboard focus shows a
  3 px solid `#f6cb45` outline, 3 px away from it.
- **Logo.** The approved drawing, a yellow rounded square with a dark Cthulhu head, replaces the one
  in the header and footer, and the favicon. Source: `deep-mark.svg` in the project's shared files,
  the design's `images/logo.svg`. The file named `logo.svg` there is a rejected version.
- **Technology icons and tags.** Icon and label are light, on a dark tag.
- **Company logos** on Résumé keep their tiles: dark for Dell, Da Vinci and CUP, whose logos are
  white; white for FIAP, Unisinos and UFRGS.
- **Two comments** still in Portuguese, in `src/styles.css` and `fade-in.directive.ts`, become
  English (`docs/conformance.md`, note 36).

**What later entries can rely on:** the token roles, the CSS variables, the font, the buttons and
the focus outline. They add no loose color, and a new color pair gets a row in the contrast test.

Constraints; the mechanism is otherwise free:
- No page text, link, address, tab title, language marking or page structure changes.
- No image shown today is removed, except the old logo and favicon.
- No new dependency. `npm start`, `npm run build` and `npm test` all use the same token values.

## Out of scope
- Image dimensions, `prefers-reduced-motion`, and showing tall blocks despite the fade-in:
  `steady-pages`. This slice only checks that it makes no block too tall (criterion 5).
- The new top bar, and controls that a keyboard cannot reach or reaches twice: `site-header`,
  `projects-page`, `about-gallery` and `project-page`, each for its own controls.
- The new footer, its tentacles drawing, and the LinkedIn badge: `contact-footer`.
- The other approved images, each with the entry that uses it: the Home illustration in
  `home-opening`, the portrait in `home-approach`, and project screens in the project entries.
- New layouts and texts: the entry that replaces each page.
- Loading only the technology icons in use: `resume-skills`.
- Hosting Material Symbols in the site.
- Deploying, which belongs to `/quest-ship`.

## Acceptance criteria
1. **One source of colors.** `src/styles.css`, `src/index.html`, and the styles, templates and code
   in `src/app/` hold no color value (hex, `rgb()`, `hsl()` or a name such as `darkblue`) and no
   font family besides the token's and the icon font. `transparent`, `inherit` and `currentColor`
   are allowed. A permanent check fails and names the file when one is added. Changing a value in
   the token file changes it on the pages, with no second copy to edit by hand.
2. **The look.** In the running site the page background, text, buttons and focus outline have the
   values in Scope. A permanent test covers the three button styles: height, radius, text size and
   weight, colors and border. Text uses Schibsted Grotesk loaded from the site's own address, `ã`,
   `ç`, `é` and `æ` included, and the site requests no text font from Google. The font's license is
   in the repository next to its files.
3. **Logo and favicon.** Header and footer show the approved drawing on every page, by the name.
   It is decorative (`alt=""` or hidden from assistive technology), and the header's still leads to
   Home in the page's language. The browser tab shows it at `/` and at
   `/pt/projects/this-site`, and `/favicon.ico` no longer returns the old icon.
4. **Contrast, permanent test.** A test reads the token file and computes the WCAG ratio of each
   pair the site uses, one named row each. At least these:

   | Pair | Minimum |
   |---|---|
   | Text, strong, softer and muted text on background, surfaces, warm surface and footer | 4.5 |
   | Accent and hover accent on the same | 4.5 |
   | Dark text on accent and on hover accent | 4.5 |
   | Control borders and focus outline on background, surfaces, warm and footer | 3 |
   | Skill bar fill on its track | 3 |

   The divider color, about 1.5:1 on the background, never marks the edge of a control.
5. **Built site, checked by an agent.** After `npm run build`, in a browser, at 1280x800 and
   375x667, on every page in both languages and in the states listed in Scope:
   - Every text has at least 4.5:1 with what is behind it, or 3:1 if large (24 px, or 18.66 px
     bold). Icons, white logos and control edges have 3:1. Text over an image counts as if the image
     were white where the text is light.
   - No light section of the old look is left. No text is cut or overlaps, and no page gains a
     horizontal scroll that it lacks today.
   - Tabbing through each page shows the whole focus outline at every stop.
   - No block that fades in becomes taller than the limit: 2666 px at 1280x800 and 2223 px at
     375x667. Heights are measured before and after the change. A block already over the limit today
     is recorded in the `steady-pages` entry and does not fail this criterion.

   The result is reported at the Checkpoint; it is not a permanent test.
6. **Checks and documents.** `npm run typecheck`, `npm run check-code`, `npm run build` and the full
   test suite exit with 0. Existing tests change only as listed below. These are updated:
   - `docs/architecture.md`: risk 9 says how tokens reach the CSS, and the stack table and
     "Not decided here" still hold.
   - `docs/adr/`: a new ADR records how tokens reach the CSS and the font kept in the site, with the
     alternatives set aside.
   - `docs/codemap.md`: the token file, the fonts, and what still comes from Google.
   - `docs/accessibility.md`: the contrast check and its result, and the known problems that remain.
   - `docs/conformance.md`: notes 29, 31 and 36, with reduced motion now in `steady-pages`.
   - `guilds/stack/ui.md`: tokens, font and contrast as they are now.

### Existing tests
Baseline: 502 passing, 0 failing (2026-12-30, on f630aee). By reading and searching the spec files:
- **No assertion needs to change.** None checks the drawing of the logo, a color or a font.
- **Setup only**: a provider or stand-in may be added where a component now needs one. The
  assertions stay.
- **These stay asserted**, among all others: the header logo is `a.header__link` and leads to Home
  in the page's language (`app.component.spec.ts`, `app.portuguese.spec.ts`); the "next page" button
  is `tertiary` and `medium` (`next-page.component.spec.ts`); button labels and destinations; the
  gallery's enlarged image opens and closes; company logos keep their file and `alt`.

If another assertion fails, the change is wrong or the Brief is: stop and report, do not edit it.

## Edge cases
- **Before the application loads**, the page is already dark, with no white flash.
- **The font fails or is slow to load**: text shows at once in the system font.
- **Google Fonts is blocked**: icon names appear as words, as today. The text font is not affected.
- **White images.** The three AI logos on Home and the Dell, Da Vinci and CUP logos are white, so
  what is behind them stays dark.
- **Names of AI tools on About** have eight dark colors, and "Cthulhu" changes color all the time.
  None can be read on a dark page. See the decision below.
- **Photos with light corners** or a light background are kept as they are. One that looks wrong on
  dark is reported at the Checkpoint, not edited.
- **Certificate order list.** The closed list and its open options are both readable on dark.
- **Controls over images** (slider arrows and dots, and the gallery's close button) have a
  background of their own, so that they can be seen on light and dark images.
- **Project cards.** At 375 px the text is always over the image; at 1280 px, only on hover. Both
  count in criterion 5.
- **Two focus stops on one button**, known from `guilds/stack/ui.md`: both show the outline.
- **LinkedIn's badge** loads from LinkedIn and keeps its light look. It is outside criteria 1, 2, 4
  and 5. The page around it is not.
- **The section switched off on Home** (`homepage-portfolio`) follows criterion 1, but nobody can
  see it, so it is outside criterion 5.

## Open questions / assumptions

### Decided by the developer (2026-12-30)
- **The split** into `visual-identity` and `steady-pages`, with the logo here and the footer's
  tentacles in `contact-footer`.
- **Certificate titles** are white with a yellow underline, chosen at Artificer's Checkpoint: a long
  list of yellow titles drew more attention than the jobs.
- **The approved images may enter this public repository**, each with the entry that uses it. This
  replaces the rule that kept them out (`docs/quest-brief.md`, `docs/approved/README.md`).

### Confirmed by the developer when approving this Brief (2026-12-30)
- **The font is kept in the site itself**, with no new dependency. The UX/Frontend Guild's default
  is the system font; the approved design is the reason to deviate. Alternatives set aside: the
  system font, which is not the approved look, and Google Fonts, which sends each visitor's request
  to Google.
- **`tertiary` looks like `secondary`**, because the design has two button styles. Yellow then marks
  only the main buttons. Alternative set aside: make it yellow, so that the "next page" buttons
  stand out more.
- **Names of AI tools on About** become bold light text, without a color each, and "Cthulhu" stops
  changing color. The Instagram link is yellow. Alternative set aside: a lighter version of
  each color.
- **Only colors and font families are checked for loose values.** The Guild also asks this of
  spacing, sizes and radii. The token file has them and the buttons use them, but the rest of the
  current pages keeps its values until an entry replaces each page. Alternative set aside: convert
  everything now, much of it in pages about to be replaced.

### Assumptions
- Material Symbols stays on Google Fonts for now, so each visit still makes a request to Google.
- The logo file carries a content-credentials record, most of its 8 KB, which says that it was
  provided by Claude. It is copied unchanged, so the record becomes public with it.
- `danger`, `success` and `warning`, which the Guild's token file asks for, keep the Guild's values.
  Nothing on the site uses them, so they have no row in the contrast test.
- Which surface each section uses is Artificer's choice, among the tokens.
- The slice fits one Artificer pass: no new screen, and one token file. It touches the style of
  almost every component, so it is the widest change so far.
