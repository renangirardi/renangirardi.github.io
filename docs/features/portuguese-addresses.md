# Portuguese addresses

## Context
The Quest Brief asks for every page in English at the main address and in Portuguese under `/pt`.
This step, the first of three, creates the Portuguese addresses and keeps the visitor inside the
language. The pages there still show the English texts until later entries bring the Portuguese ones.

## Scope
**The address rule.** The Portuguese address of a page is `/pt` followed by its English address, in
the same words. Today:

| English address | Portuguese address |
|---|---|
| `/` | `/pt` |
| `/about` | `/pt/about` |
| `/resume` | `/pt/resume` |
| `/projects` | `/pt/projects` |
| `/projects/<route>`, each project in `portfolio.ts` | `/pt/projects/<route>` |
| `/contact` | `/pt/contact` |

- **Pages** open at their Portuguese addresses, with the same content as the English ones.
- **Language of a page**: English or Portuguese, decided by the address alone. It is Portuguese when
  the first part of the address is exactly `pt`. `bilingual-texts` relies on this.
- **Links** inside the site keep the language of the page they are on: logo, desktop menu, mobile
  menu, Home buttons, the "next page" blocks and the project grid.
- **Document language**: `<html lang>` says `pt-BR` on Portuguese addresses and `en` on the others.
- **Files**: `npm run build` writes both files (`<address>.html` and `<address>/index.html`) for
  every Portuguese address.

Constraints; the mechanism is otherwise free:
- One build serves both languages, with no new dependency.
- `list-page-addresses` rejects nested routes and every path with a parameter except
  `projects/:route`. `scripts/write-page-files.mjs` replaces the imports of `app.routes.ts` with
  empty values, so routes made by an imported function would break the build. Either keep within
  these limits or change both on purpose, keeping their rejections.

## Out of scope
- Any Portuguese text, the format for texts in two languages, the check for missing translations
  and the language link: `bilingual-texts`. Until then no link in the site leads to `/pt`.
- `hreflang` links between the two versions of a page: `language-alternates`.
- Portuguese versions of the old addresses, such as `/pt/cv`. They never existed.
- Unknown addresses and unknown projects, in either language: `not-found-page`.
- Removing `/contact` and `/pt/contact`: `contact-footer` handles both.
- The final look and place of the language button, and the mobile menu's ordinary links, which
  reload the page: `site-header`.
- A tab title for project pages: `project-page`.
- Generating the full text of each page at build time.
- Deploying, which belongs to `/quest-ship`.

## Acceptance criteria
1. **Pages and links.** Each Portuguese address in Scope shows the same page, texts and tab title
   as its English address. On a Portuguese address, every link listed in Scope leads to a
   Portuguese address, and the logo leads to `/pt`. On an English address, every link leads where
   it does today. A browser set to Portuguese that opens `/about` stays on `/about`, and one set to
   English that opens `/pt/about` stays there.
2. **Document language.** `<html lang>` is `pt-BR` on every Portuguese address and `en` on every
   other, when the page opens and after moving between the two without a reload. While a Portuguese
   address shows English text, that text sits inside an element with `lang="en"`.
3. **No forgotten page.** A project added to `portfolio.ts` gets its page and files in both
   languages with no other edit. A page added to `app.routes.ts` in one language only makes
   `npm run build` or the test suite fail and name the missing address. Forwards of old addresses
   are the only exception.
4. **Built files, checked by an agent.** After `npm run build` from a clean `dist/`, both files of
   each Portuguese address exist, with `<base href="/">` and `<html lang="pt-BR">`. The files of
   other addresses keep `lang="en"`. A plain static server with no fallback to `index.html` serves
   the output: every address in Scope ends in status 200, with and without a trailing slash, and
   meets criteria 1 and 2 in a browser. No request for the site's own files fails. The result is
   reported at the Checkpoint; it is not a permanent test.
5. **Checks and documents.** `npm run typecheck`, `npm run check-code`, `npm run build` and the full
   test suite exit with 0. Existing tests change only as listed below. These are updated:
   - `docs/architecture.md`: risk 2 names `language-alternates`. Risk 3 says what is settled here
     and leaves the texts to `bilingual-texts`. Risk 4 names `bilingual-texts`. "Not decided here"
     no longer lists the language mechanism or the addresses under `/pt`.
   - `docs/adr/`: a new ADR records the language mechanism and the alternative set aside.
   - `docs/codemap.md`: the route table shows the Portuguese addresses, and any new module.
   - `guilds/stack/ship.md`, "Addresses": the build also writes the Portuguese files, whose only
     difference from `index.html` is the language.
6. **Live site, checked in `/quest-ship`.** After the deploy, every Portuguese address ends in
   status 200, with at most one 301, to the same address with a trailing slash. This does not block
   finishing the feature in `/quest-forge`.

### Existing tests
Baseline: 226 passing, 0 failing (2026-12-30). These may change, by subject:
- **Which route opens an address that gets a file**, in `app.routes.spec.ts`: the expected route and
  project are extended to Portuguese addresses. What is asserted for English and old addresses stays.
- **Which addresses get a file**, in `list-page-addresses.spec.ts`: Portuguese addresses may be
  added to the input and the expected list. Every rejection stays asserted.
- **The form in which a link's destination is passed**, in `next-page.component.spec.ts` (the
  `routerLink` value) and `portfolio.component.spec.ts` (the `navigate` call): the form may change
  if the test still asserts the same English address.
- **Setup only**, in component tests and `src/testing/mount-on-home.ts`: a provider, a stand-in for
  the router or a starting address may be added so that the component can tell the language. The
  assertions stay.

These stay asserted as they are: labels, headings, texts and tab titles; where each link leads on an
English address; and the forwarding of old addresses, with its query string, fragment and history.

## Edge cases
- **`/pt` with a trailing slash**, or any Portuguese address with one: shows the same page.
- **Look-alikes.** `/ptx` and `/PT` are not Portuguese addresses but unknown ones. A project whose
  `route` is `pt` would be English at `/projects/pt`.
- **Old address under `/pt`**, such as `/pt/cv`: an unknown address. It is not forwarded, and gets no
  file.
- **Unknown project**, such as `/pt/projects/nope`: behaves as `/projects/nope` does today.
- **Query string or fragment**: the site reads neither. Absent, empty, unknown or repeated values,
  including `?lang=pt`, change neither the page nor its language. They stay in the address.
- **Addresses ending in `.html`**, such as `/pt/about.html`: files answer with 200 but no page exists
  for them, as for the English ones today. `not-found-page` owns them.
- **Mobile menu**: its links reload the page, so they work only because the files exist.
- **Before the application loads**: the file already carries the right `lang`.

## Open questions / assumptions

### Decided by the developer (2026-12-30)
- **Three slices** of the original `bilingual-site` entry: this one, `bilingual-texts` and
  `language-alternates`.
- **Same words under `/pt`**, as in `/pt/projects`. Alternative set aside: translated words, as in
  `/pt/projetos`.

### Stated to the developer, not chosen by him
- **No redirect by browser language.** The decision card said so for every option, and he did not
  object. A shared link opens in the language it was shared in.

### Proposed defaults, to confirm at the Herald Checkpoint
- **One build that picks the language from the address.** It adds no dependency, and one test run
  covers both languages. Alternative set aside: `@angular/localize`, with one build per language. It
  brings its own check for missing translations, but adds a package, translation files and a second
  output folder.
- **`pt-BR` as the language code**, since the approved texts are in Brazilian Portuguese.
  Alternative set aside: `pt`.
- **English text under `/pt` is marked `lang="en"`**, so that screen readers pronounce it correctly.
  Alternative set aside: leave it unmarked until the texts arrive.
- **`/pt/contact` exists** until `contact-footer`, so that the menu works in both languages.
  Alternative set aside: leave it out, with Contact leading out of `/pt`.

### Assumptions
- The feature fits one Artificer pass: existing pages gain a second address, with no new screen.
- The tab title stays in English under `/pt` until `bilingual-texts`. A title cannot be marked as
  being in another language.
- GitHub Pages serves these files as `direct-links` assumes. Only criterion 6 confirms it.
