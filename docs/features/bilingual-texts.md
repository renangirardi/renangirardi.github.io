# Bilingual texts

## Context
The Quest Brief asks for every page in English and Portuguese, with a language button at the top.
`portuguese-addresses` created the pages under `/pt`, still in English. This step, the second of
three, brings the first Portuguese texts, the link between languages and the format for the rest.

## Scope
**The texts.** On Portuguese addresses the menu, footer and tab titles are in Portuguese. This table
is complete, and the developer approved it on 2026-12-30:

| English | Portuguese | Where |
|---|---|---|
| About me | Sobre | desktop and mobile menu |
| Curriculum vitæ | Currículo | desktop and mobile menu |
| Portfolio | Projetos | desktop and mobile menu |
| Contact | Contato | desktop button and mobile menu |
| All Rights Reserved. | Todos os direitos reservados. | footer (see below) |
| Renan Girardi - Homepage | Renan Girardi - Início | tab title, `/pt` |
| Renan Girardi - About Me | Renan Girardi - Sobre | tab title, `/pt/about` |
| Renan Girardi - Curriculum vitæ | Renan Girardi - Currículo | tab title, `/pt/resume` |
| Renan Girardi - Portfolio | Renan Girardi - Projetos | tab title, `/pt/projects` |
| Renan Girardi - Contact | Renan Girardi - Contato | tab title, `/pt/contact` |
| Português (new) | English (new) | language link |

The footer line starts with "Copyright © {year} Renan Girardi." in both languages. The language link
names the other language: "Português" on English pages, "English" on Portuguese ones.

- **Language link**, in the desktop header and in the mobile menu. It leads to the same page in the
  other language and keeps the query string and fragment. It is an ordinary link that loads the page
  again, as the mobile menu's links do today.
- **Language marking** (`lang`). The menu and footer are marked with the page's language. Page
  contents, still in English, stay marked `en`. The language link is marked with the language it
  names.
- **Format for texts in two languages.** Each text is written once, with its English and Portuguese
  side by side, and may contain a value, such as the year. A missing or empty translation fails a
  check that names the text.

**What later entries can rely on**, for interface texts and for content files (architecture risk 4):
- One text in two languages has one type, usable in both kinds of file.
- Texts written in the format and added to the check are covered with no change to its rules.
- The language shown comes from the address, through `LanguageService`.
- An entry that translates part of a page changes the marking of that part only.

Lists, dates and the shape of projects or jobs in two languages are decided by the entries that need
them.

Constraints; the mechanism is otherwise free:
- No new dependency, one build, no redirect by browser language, and no stored language choice.
- `scripts/write-page-files.mjs` loads `app.routes.ts` with every import empty, except
  `page-language`. Reading a title from an imported module, or calling an imported function, while
  that file loads would break `npm run build`. Avoid it, or change the script on purpose and keep
  its checks.

## Out of scope
- Page contents: Home buttons, "next page" blocks, page bodies and `src/app/core/content/`. The
  entry that replaces each one brings its Portuguese.
- The final look and place of the language link, the new menu, and the header's known accessibility
  gaps, such as the menu button that a keyboard cannot use: `site-header`.
- The new footer, the LinkedIn link with no name, and removing the contact page: `contact-footer`.
- A tab title for project pages: `project-page`.
- `hreflang` links for search engines: `language-alternates`.
- A page for unknown addresses: `not-found-page`.
- Any change to the English texts, the English titles or where today's links lead.
- Deploying, which belongs to `/quest-ship`.

## Acceptance criteria
1. **Texts and titles.** Each address with a Portuguese title in the table shows it, and every
   Portuguese address shows the Portuguese menu and footer, with the current year. English addresses
   show the English column. This holds when a page opens and after moving between languages without
   a reload. Between header and footer, each Portuguese page shows the same text as its English one.
2. **Language link.** The desktop header and the mobile menu each have one. On every page, project
   pages included, it reads and leads as below, and following it loads the page again:

   | On | Link text | Leads to |
   |---|---|---|
   | `/` | Português | `/pt` |
   | `/pt` | English | `/` |
   | `/resume` | Português | `/pt/resume` |
   | `/pt/projects/this-site` | English | `/projects/this-site` |
   | `/about?x=1&x=2#top` | Português | `/pt/about?x=1&x=2#top` |
   | `/pt?x=1#top` | English | `/?x=1#top` |

3. **Language marking.** The nearest `lang` around each text matches the language of that text: menu
   and footer follow the page, page contents are `en`, and the language link is `pt-BR` when it
   reads "Português" and `en` when it reads "English". `<html lang>` works as today.
4. **Missing translation.** Removing either language of a text makes `npm run typecheck`,
   `npm run build` or the test suite fail and point to that text. So does leaving it empty or with
   only spaces. A text that is the same in both languages is accepted.
5. **Built site, checked by an agent.** After `npm run build` from a clean `dist/`, a static server
   with no fallback to `index.html` serves the output. In a browser, criteria 1 to 3 hold on every
   page in both languages. At 1280 px and at 375 px wide, the language link can be seen and used
   (on the narrow screen, after opening the menu), no menu text is cut or overlaps, and a round trip
   ends on the starting page. The result is reported at the Checkpoint; it is not a permanent test.
6. **Checks and documents.** `npm run typecheck`, `npm run check-code`, `npm run build` and the full
   test suite exit with 0. Existing tests change only as listed below. These are updated:
   - `docs/architecture.md`: risk 3 says the format, menu, footer and titles are settled and page
     texts are left. Risk 4 says what the format gives and what its entries still decide. "Not
     decided here" no longer lists the format of texts in two languages.
   - `docs/adr/`: a new ADR records the text format and the alternative set aside.
   - `docs/codemap.md`: any new module and changed dependency.
   - `guilds/stack/build.md`: where texts in two languages go and how a missing one is caught.

### Existing tests
Baseline: 392 passing, 0 failing (2026-12-30). These assertions change, by subject:

In `app.portuguese.spec.ts`:
- **Texts of each page.** Today the whole app equals the English one. Now the page contents do, and
  the menu and footer follow the table.
- **Marking.** Today the app is `en` and nothing in it has another `lang`. Now criterion 3 applies,
  and page contents still have no other `lang`.
- **No link leaves Portuguese.** Still true of every internal link except the language link, which
  leads to the English page.
- **Exact list of header links.** The same eight, in the same order, plus the language links.
- **Buttons of each page.** The header's "Contact" becomes "Contato". The page's own buttons stay,
  including "Contact" on `/pt/projects`.

In `app.routes.portuguese.spec.ts`:
- **What each Portuguese address shows**, with and without a trailing slash. The title is the one in
  the table instead of the English one. Page and project still equal the English ones.

In every test file:
- **Setup only**: a provider, a stand-in or a starting address may be added where a component now
  needs the language, as in the header and footer tests. The assertions stay.
- **Everything else stays asserted**, including: English labels, titles and destinations
  (`app.component.spec.ts`, `app.routes.spec.ts`); project pages leaving the tab title alone;
  destinations of all other links under `/pt`; `<html lang>`; which addresses get files, and every
  rejection; and the forwarding of old addresses.

## Edge cases
- **Project page.** It sets no title. After the language link, the page loads again and the tab
  shows "Renan Girardi", as when a project address is opened directly today. No title in the other
  language remains. Coming from the project list, the list's title stays, in the same language.
- **Query string and fragment.** The site reads neither. Absent, empty, unknown or repeated values,
  `?lang=` included, are carried over as they are and do not change the language.
- **Link address.** It always starts with a single `/` and stays on this site. `/pt//example.com`
  must not give a link to `example.com`.
- **Unknown address**, such as `/nope`. The link leads to the other-language form of the address the
  browser shows at that moment, with no error of its own. The router may already have put back the
  last page's address, or `/`. What the visitor sees is as broken as today.
- **Unknown project**, such as `/projects/nope`: the link leads to `/pt/projects/nope`, and back.
- **Old address**, such as `/cv`: it forwards first, so the link leads to `/pt/resume`.
- **Back** after switching returns to the page in the previous language.
- **Icon names.** "menu" and "close" in the header are names the icon font draws, not texts. They
  are not translated, or the icons would disappear. They are outside criteria 1 and 3.
- **Before the application loads**, the tab shows "Renan Girardi" in both languages, as today.

## Open questions / assumptions

### Decided by the developer (2026-12-30)
- **This slice** of the former `bilingual-site`, and that he approves the Portuguese texts.

### Proposed defaults, confirmed at the Herald Checkpoint (2026-12-30)
- **The Portuguese texts in Scope.** Page names follow `site-texts.md`. Alternatives set aside:
  "Sobre mim", "Portfólio", "Curriculum vitæ" kept in both languages, and "Página inicial".
- **Link text "Português" / "English"**, each in its own language. Alternatives set aside:
  "PT" / "EN", which is shorter but less clear, and flags, which stand for countries.
- **The language link loads the page again.** It clears the old title on project pages and closes
  the mobile menu. Alternative set aside: switching without a reload, which is smoother but leaves a
  title in the other language on project pages until `project-page`.
- **Query string and fragment are kept.** Alternative set aside: drop them. The site does not use
  them, but a shared link may carry them.

### Assumptions
- English menu names stay as they are, although they differ from the new addresses. `site-header`
  replaces them.
- Until later entries, a Portuguese page has a Portuguese menu around English contents. Nothing on
  the page explains this.
- The feature fits one Artificer pass: one text format, one link, and no new screen.
