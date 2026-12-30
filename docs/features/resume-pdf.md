# Résumé PDF

## Context
The Quest Brief wants the résumé downloadable as a PDF, in both languages and with no e-mail. The
texts are approved and on the Résumé page. This entry writes them to two files when the site is
built, and adds the download to Home and to the Résumé.

## Scope

### The two files
| | English | Portuguese |
|---|---|---|
| Address, in `/assets/resume/` | `Renan-Girardi-Resume.pdf` | `Renan-Girardi-Curriculo.pdf` |
| Document title | Renan Girardi - Résumé | Renan Girardi - Currículo |
| Document language | `en` | `pt-BR` |
| Link to the site | `renangirardi.github.io` | `renangirardi.github.io/pt` |

Each has two A4 pages, in this order. The texts come from the sets of `core/content/` that the site
shows, so the PDF and the page cannot differ.
1. Name and title (`OPENING_TEXTS`); the LinkedIn link, to the footer's address and shown as
   `linkedin.com/in/renan-girardi-freitas-6603b01a1`; the site link; a gold bar.
2. Summary: heading and paragraph.
3. Experience, six jobs: period; "job, company"; three bullets; technologies.
4. Skills, six groups: name; items.
5. Education, three degrees: years; course; institution.
6. Certificates, only the 11 highlighted, in their four groups: name, which is the link to it, then
   issuer and year (", Alura, 2025").

Technologies and skills are separated by " · ". Each page ends with "Renan Girardi · 1/2" or "2/2".
**Left out on purpose**: the other 12 certificates, descriptions and tags of the degrees, photo,
Cthulhu, logos, city, phone, e-mail, and any statement of availability.

### Look of the PDF
In pt. Font: Schibsted Grotesk, embedded. White page, to print well.

| Part | Values |
|---|---|
| Margins | 46 at the sides, 44 above, 40 below |
| Columns | 108 (periods, group names), 10 between, the rest for the content |
| Name; title | 30, weight 800, ink; 13, weight 700, soft |
| Links of the header | 9.5, weight 500, link color, no underline, side by side |
| Bar | 3 high, full width, `primary` |
| Section headings | 14.5, weight 800, ink; a line of 0.7 above each job and degree |
| | and above the first group of skills and of certificates |
| Job and course; group names | 10.8, weight 700, ink; 9.5, weight 700, ink |
| Summary; bullets, skills, institutions | 9.8, weight 400, ink; 9.5, weight 400, ink |
| Periods and years; technologies | 9, weight 500, soft; 8.8, weight 500, soft |
| Certificates | 9.1: name in weight 500, link color; the rest in weight 400, soft |
| Page number | 8, weight 500, soft, at the right |

Colors: ink `#061f24` (the token `onPrimary`), soft `#3b5257`, link `#0b5563`, line `#cfdcda`, bar
`#f6cb45` (the token `primary`). The three new ones are a separate `print` set in
`src/styles/tokens.ts`, not in `colors`, so they do not become CSS variables.

### On the site
| | Home | Résumé |
|---|---|---|
| Text | Download résumé / Baixar currículo | Download résumé (PDF) / Baixar currículo (PDF) |
| Place | beside "See projects", after it | after the summary's paragraph, at the left |
| Spacing, in px | 12 between the two; the row keeps 8 above | 24 above |

- On Home the row is centered and wraps, with 12 between lines.
- It is a native link, `<a href download>`, in a new small component in `shared/components/`:
  `app-button` navigates to a route, and this is a file. It has no `lang` of its own.
- It looks like the secondary `app-button`, at least 48 high, with the site's focus outline. Unlike
  `app-button`, its text may wrap, so that enlarged text fits a phone.
- The language of the page decides the file, also after changing language without a reload.
- The `href` is relative (`assets/resume/...`), like the images of Home.

### Constraints
- **Command**: `npm run resume-pdf`, a Node script, writes both files to `public/assets/resume/`.
  Git ignores the folder. It runs wherever `tokens` runs: before start, build, watch, test and
  test:coverage. So the server, the build and the tests have the real files.
- **It fails**, with exit code 1 and a message, and writes neither file, if a character has no glyph
  in the font, a PDF does not have exactly two pages, or a text or link has an e-mail address.
- **Text**: real and selectable. U+2011 (non-breaking hyphen), which the font lacks, becomes "-".
  Ligatures are off: in the simulation, "Certificados" was extracted as "Certifcados".
- **Structure**: a tagged PDF, with headings and paragraphs; bar, lines, dots and page numbers
  are decoration. Certificate names are marked with their own language. A job, a degree, a
  certificate group, or a heading with its first item, is not split between pages.
- **Same input, same file**: author "Renan Girardi", and both dates fixed at 1970-01-01.
- **Pure logic**: what the PDF says, in order, for a language, is a function in `core/utils/`, with
  no drawing. Drawing stays in `scripts/`.
- **Texts**: the two button texts, document titles and file names are a new set of `TranslatedText`,
  in `core/content/`, used by the site and the script.
- **Two new devDependencies**, used only when building; nothing of them reaches the visitor:
  - `pdfkit` 0.21.0 (MIT) writes the PDF without a browser.
  - `@expo-google-fonts/schibsted-grotesk` 0.4.2 (MIT and OFL-1.1) is the site's font as TTF files.
    The site's own file gives a single weight, and `pdfkit` fails on accents in woff2 files.

## Out of scope
- `site-header` and `contact-footer`: a link to the PDF in the menu or footer.
- `resume-summary`, `resume-experience`, `resume-skills` and `resume-certificates`: their texts.
- CI (`ci-checks`, pull request 18). Deploying: `/quest-ship`. Until then the live site has no PDF.

## Acceptance criteria
1. **What the PDF says.** For each language, the function gives exactly the texts above, in order: 6
   jobs, 6 skill groups, 3 degrees and 11 certificates, with their links. It gives nothing listed as
   left out, no U+2011 and no e-mail address.
2. **Files.** The test server serves both files at the addresses above. Each starts with `%PDF-`,
   has two pages, its document language, and links only to LinkedIn, the site and the
   11 certificates.
3. **Buttons.** `/` and `/resume` show the English text and lead to the English file; `/pt` and
   `/pt/resume` the Portuguese ones, opened directly and after changing language without a reload.
   Each is one `<a>` with `download`, one Tab stop, and no fade-in, animation or transition. On Home
   it comes right after "See projects".
4. **Script, checked by an agent.** Two runs give identical files. With a temporary change, each of
   the three failures exits with 1, names the problem and leaves the existing files as they were.
   From the built site, the text extracted from each PDF has every text of criterion 1, letter by
   letter; the title, author, tags and languages are right; and the pages match the Look table.
5. **Built site, checked by an agent.** On `/`, `/pt`, `/resume` and `/pt/resume`, at 1280x800,
   768x1024, 375x667 and 320x568:
   - Each button downloads its file with the right name, by mouse and by Enter.
   - Sizes and spacing match. On Home at 1280x800 both buttons are whole in the first screen.
   - Text has at least 4.5:1 and the border 3:1. Nothing is cut or overlaps, also with the text at
     200%; there is no new horizontal scroll, and the focus outline shows whole.

   Criteria 4 and 5 are reported at the Checkpoint, with screenshots; they are not permanent tests.
6. **Checks and documents.** `npm run typecheck`, `npm run check-code`, `npm run build` and the full
   suite exit with 0, and `npm run audit:deps` finds nothing new. Existing tests change only as
   listed below. These are updated:
   - `docs/adr/0006-...`: new, for how the PDF is made, its two dependencies and the build step.
   - `docs/architecture.md`: lines 41-43 (the PDF reads the sets), 92 (the build), 131, 151-152.
   - `docs/codemap.md`: line 4, the module tables (new util and component; lines 31, 33, 38-40) and
     the script under "Entry points".
   - `docs/accessibility.md`: lines 26-31 and 59-62 (Tab stops), and the results of criterion 5.
   - `README.md`: a line for the command after line 65. `docs/feature-backlog.md`: the status.
   - `guilds/stack/build.md`, lines 89-90 (generated files), by the orchestrator.

### Existing tests
Baseline: 970 passing, 0 failing (2026-12-30, on 25545a0); 1060 once `ci-checks` was merged in.

- **`homepage-opening.component.spec.ts`**, lines 47-58: each list gains the button's text, last.
  Line 61: the name loses "and no résumé button". Exact texts and order stay asserted.
- **Same file**, lines 127-133: the Tab stops are exactly two, the button, then the link.
- **`cv-summary.component.spec.ts`**, lines 69-72: the button's text joins the exact list.
- **Same file**, lines 86 and 99-104: no image or control, except exactly one `a`, which is the only
  Tab stop. The rest of the test stays.
- **Same file**, lines 115 and 131: three texts in the page's language, not two. Line 117, a single
  `lang`, stays.
- **`translations.spec.ts`**, lines 4-28: the new set is imported and joins the object checked.

`tokens.spec.ts` gains rows, with no change to the others: ink, soft and link on white, at least
4.5:1. A test that reads the PDF uses XMLHttpRequest, as `look.spec.ts` does (lines 14-24): the
network guard fails a test that uses `fetch`.

Read, and expected to pass unchanged: `cv-summary.component.layout.spec.ts`, `app.texts.spec.ts`,
`cv.component.spec.ts`, `look.spec.ts`, `find-loose-styles.spec.ts`, the specs of `app-button`, and
those of the other sections of Home and the Résumé. Also `app.portuguese.spec.ts`: lines 41-44 and
139 look for buttons, not links, and lines 187-195 for addresses that start with `/`. If another
assertion fails, stop and report; do not edit it.

## Edge cases
- **Longer texts later**: a third page makes the script, and so the build, fail. The entry that adds
  the text decides what to shorten. A new character without a glyph does the same.
- **"e-mail marketing"**: words in the text of a job. Only an address (`name@host`) fails.
- **`ng serve`, `ng build` or `ng test` run directly**: they skip the script, as with the tokens; in
  a clean clone the files are then missing. `npm start` does not see a text changed while it runs.
- **Phones**: some browsers open the PDF instead of saving it. At 375x667 the Home button is below
  the first screen, and at 320 px it is under "See projects".
- **Loose-color check**: it reads `src/app/`, `src/styles.css` and `src/index.html`, not `scripts/`.
  It would not catch a color written in the script, so the review does.

## Open questions / assumptions
Decided by Renan: made by the project, two languages, Home and Résumé, no e-mail, LinkedIn as the
only contact, and Home's button text (`docs/approved/site-texts.md`, line 34). Proposed here, and
approved by him on 2026-12-30 after a simulation:

- **Button on the Résumé**: "Download résumé (PDF)" / "Baixar currículo (PDF)" is a new text.
  "(PDF)" because the page is already the résumé. Set aside: the same text as on Home.
- **Two pages, on white**, with the content and order above. Set aside: the site's dark look, which
  prints badly.
- **Only the 11 highlighted certificates**, and degrees without description or tags. Set aside: all
  23, which would not fit.
- **The site's address in the header**, beside LinkedIn: a link to the work, not a contact channel.
- **File names** with the name first, without accents.
- **Dates of 1970** in the file's properties, which few people open. Set aside: the date of the
  build, which would make every file different.
- **`pdfkit`**. Set aside: printing the page with Chromium, which needs a browser wherever the site
  is built, CI included.
- **One Brief**: the files and the buttons are of no use apart.
