# Stack profile — UI

> This Quest's own profile (`custom`): Angular templates and plain CSS.
> Written by Loremaster on 2026-12-29. Read with `guilds/ux-frontend.md`; it
> loosens none of its rules.
> **Missing** marks what is not set up. `(to confirm)` marks what no project
> file confirms or no run has shown to work here.

## Accessibility tools
None is installed. **Missing**:
- Lint of templates (alternative text, labels, roles, clicks on elements
  that are not controls). Proposed: the template rules of `angular-eslint`
  (to confirm), inside `npm run check-code`.
- Accessibility checks in component tests. Proposed: `axe-core` with
  Jasmine (to confirm).
- Contrast test of the color pairs, in the test of the token file.
- Audit of the running site, score 90 or more. There is no preview
  deployment (`ship.md`, "Host"), so it would run against a local
  production build. Proposed: Lighthouse (to confirm). Every address needs
  to be in the list, in both languages once they exist.

## Design tokens
- Today: CSS variables in `src/styles.css` (six colors, page width, two
  gutters), plus loose color values in most component styles, in
  `skill-bar.component.ts` and in some templates.
- The Guild's `/styles/tokens.ts` does not exist. **Missing**. Backlog:
  `visual-identity`.
- Plain CSS cannot read a TypeScript file, so that entry also decides how
  the values reach the styles as CSS variables. The TypeScript file stays
  the only source.
- `html` has a base font size of 62.5%, so `1rem` is about 10 px on desktop.
  It changes at two screen widths. The Guild's scales are in px: convert
  them on purpose, not by copying the number.

## Font
- Today: Epilogue, from Google Fonts, for every element. Poppins and Rubik
  are also requested, but the last rule in `src/styles.css` replaces them.
- The approved design uses Schibsted Grotesk, falling back to `system-ui,
  sans-serif`. The Guild's default is the system font with nothing extra to
  download, so this is a deviation to confirm in `visual-identity`.
- Icons: Material Symbols, also from Google Fonts. The icon's name is
  written as text in the page, so an icon next to a label is hidden from
  assistive technology, and an icon alone needs a label.

## Native controls
How the Guild's "Semantic elements" and "Form labels" are met in Angular:
- An action is a `<button type="button">` with `(click)`. Never a `<div>`,
  `<span>` or `<img>` with `(click)`.
- Navigation is an `<a>` with `routerLink`, so it opens in a new tab and has
  an address. The current `app-button` puts `routerLink` on a `<button>`;
  new code uses a link.
- An enlarged image is a native `<dialog>` opened with `showModal()`, which
  handles focus and the Escape key.
- A list of choices is a `<select>` with a `<label for>`, as the certificate
  order is today.
- Every `<img>` has `alt`; decorative ones have `alt=""`.
- One `<h1>` per page, for the page's title. Header and footer have none.
- The page's `lang` follows the language shown.
- Animation respects `prefers-reduced-motion`.

### Where the current code differs
Found while documenting; not a full accessibility review.
- Clicks on elements that are not controls: the mobile menu
  (`header.component.html`), the project cards (`portfolio.component.html`),
  the gallery and its close button (`image-gallery.component.html`), and
  the arrows and dots of the slider (`image-slider.component.html`).
- Images with no `alt`: `homepage-about`, `homepage-banner`,
  `image-slider`, and the enlarged image of `image-gallery`.
- An `<h1>` in both the header and the footer.
- Two tab stops for one button: where the page imports `RouterModule`,
  `routerLink` applies to `app-button` and again to its inner `<button>`
  (from reading, not tried).
- Links with no name: `footer.component.html` line 62 (icon only) and
  `contact.component.html` line 18 (empty).
- Contrast below 4.5:1 for normal text: white on `#4a90e2` is 3.29:1, and on
  `#738fa7` 3.38:1.
- `prefers-reduced-motion` is ignored: no style or script reads it.

What is checked and what is not: `docs/accessibility.md`.
