# ADR 0005: Tokens written to CSS before each build, and the font kept in the site

## Status
Accepted

The font in the site was confirmed by the developer when approving
`docs/features/visual-identity.md`, 2026-12-30.

## Context
The UX/Frontend Guild asks for one TypeScript token file, which plain CSS
cannot read. The page must be dark before the application loads, and
`src/index.html` and the styles may hold no color. The approved design uses
Schibsted Grotesk, while the Guild's default is the system font.

## Decision
- `src/styles/tokens.ts` is the only source and imports nothing.
- A Node script writes it to `src/styles/tokens.css` (variables and
  `@font-face`), run by the `pre` scripts of `start`, `watch`, `build`, `test`
  and `test:coverage`. The file is a global style, listed before
  `src/styles.css`, and git ignores it.
- `npm run check-code` also runs `scripts/check-loose-styles.mjs`: no color or
  font family outside the tokens, and no CSS variable that nothing defines.
  ESLint's `css/no-invalid-properties` allows unknown variables, because it
  reads one file at a time.
- The font files (latin and latin-ext, variable weight) and their OFL license
  are in `public/assets/fonts/`. No package was added.

Set aside:
- Variables set by the application when it starts: the page would be white
  until then.
- A generated file kept in git: a second copy that can fall behind.
- The system font, which is not the approved look, and Google Fonts, which
  sends each visitor's request to Google.

## Consequences
- Easier: one value to change, and the same values in the server, the build
  and the tests.
- Harder: `ng serve`, `ng build` and `ng test` run directly skip the `pre`
  scripts, and `npm start` does not see a change to the tokens until it is
  restarted or `npm run tokens` is run.
- ESLint no longer reports some invalid values in a declaration that uses a
  variable, such as `width: var(--color-text) soild`.
- `check-loose-styles` searches the text and is not exhaustive. It misses, at
  least: HTML inside `.ts` files, `'solid red'` in code, single-quoted or
  `host` styles, `color(...)`, colors passed as a component input, a font
  brought by `@import`, uppercase `FONT-FAMILY` and `VAR()`, and a last
  declaration with no closing brace. It also accepts a variable defined only
  in a comment. No current file has these forms (2026-12-30).
- A new weight is free; italics are drawn by the browser, and a character
  outside the two files shows in the system font.
