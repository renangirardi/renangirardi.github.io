# ADR 0006: The résumé PDF is written by a script before each build

## Status
Accepted

Confirmed by the developer on 2026-12-30, at the Artificer Checkpoint of
`/quest-forge resume-pdf`.

## Context
The Quest Brief wants the résumé downloadable as a PDF in both languages, with
the same texts as the page. The host serves only static files, so the files
have to exist when the site is published. The reasons for the look and content
are in `docs/features/resume-pdf.md`.

## Decision
- `npm run resume-pdf` writes both files to `public/assets/resume/`, which git
  ignores. It runs wherever `tokens` runs: the `pre` scripts of `start`,
  `watch`, `build`, `test` and `test:coverage`.
- What each file says is a pure function,
  `src/app/core/utils/build-resume-content/`, over the sets of texts of
  `src/app/core/content/`. The drawing is in `scripts/`.
- Two devDependencies, used only by the script:
  - `pdfkit` (MIT) writes a tagged PDF without a browser.
  - `@expo-google-fonts/schibsted-grotesk` (MIT and OFL-1.1) is the site's font
    as TTF files: the site's own file gives `pdfkit` a single weight, and
    `pdfkit` fails on accents in woff2 files.
- Everything is drawn and checked (glyphs, two pages, no e-mail address) before
  either file is written. Fixed dates make the same input give the same file.

Set aside:
- Printing a page with Chromium, which needs a browser wherever the site is
  built, CI included.
- Files kept in git: a second copy of the texts that can fall behind.
- Writing the PDF in the visitor's browser, which would send the library to
  every visitor.

## Consequences
- Easier: a text changes once, for the page and the PDF.
- Harder: a text that makes a third page, or a character the font lacks, fails
  the build. `ng serve`, `ng build` and `ng test` run directly skip the script,
  and `npm start` does not see a text changed while it runs.
- The layout is measured in code (`scripts/resume-pdf-sections.mjs`), and the
  glyph check reads a font through a property `pdfkit` does not document.
