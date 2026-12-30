# Résumé certificates

## Context
The Quest Brief wants a résumé that can be read on the site in both languages. The Résumé still
shows the degrees in English only, and 23 certificates with equal weight in a sortable list. This
entry replaces both. It touches `core/` (content, service, models) and the `cv/` page.

## Scope
Two sections, in this order, after the experience and in today's `cv-education-container` block:
**degrees** (`app-cv-education`, kept) and **certificates** (`app-cv-certificates`, new, in
`cv/cv-certificates/`).

### Degrees
Heading: "Education" / "Formação". Three degrees, in this order. A line break inside a text is one
space. Years have an en dash with a space on each side, and are the same in both languages.

**1.** 2025 – 2026. Faculdade de Informática e Administração Paulista (FIAP).
Postgraduate in Fullstack Development / Pós-graduação em Desenvolvimento Fullstack.
- EN: Advanced postgraduate program focused on the design, development, and deployment of complete
  web applications, covering both frontend and backend technologies with modern frameworks and best
  practices.
- PT: Pós-graduação voltada ao projeto, ao desenvolvimento e à publicação de aplicações web
  completas, com tecnologias de front-end e back-end, frameworks modernos e boas práticas.
- Tags: TypeScript; React; React Native; Next.js; CI/CD; Node.js; APIs; MFEs; Software Architecture
  / Arquitetura de software.

**2.** 2020 – 2023. Universidade do Vale do Rio dos Sinos (Unisinos).
Associate in Systems Analysis and Development / Tecnólogo em Análise e Desenvolvimento de Sistemas.
- EN: Technical degree focused on analyzing business requirements, designing systems architecture,
  and developing software solutions using modern programming languages and tools.
- PT: Curso superior de tecnologia voltado à análise de requisitos de negócio, ao projeto da
  arquitetura de sistemas e ao desenvolvimento de software com linguagens e ferramentas modernas.
- Tags: Angular; Ionic; MySQL; HTML; CSS; JavaScript; System Analysis / Análise de sistemas;
  Database Modeling / Modelagem de banco de dados; Git.

**3.** 2008 – 2012. Universidade Federal do Rio Grande do Sul (UFRGS).
Bachelor of Science in Business Administration / Bacharelado em Administração.
- EN: Comprehensive undergraduate program in business administration, covering strategic management,
  marketing, finance, operations, and organizational behavior, with emphasis on decision-making and
  leadership skills.
- PT: Graduação abrangente em administração, com gestão estratégica, marketing, finanças, operações
  e comportamento organizacional, e ênfase em tomada de decisão e liderança.
- Tags: Strategic Planning / Planejamento estratégico; Project Management / Gestão de projetos;
  Business Analysis / Análise de negócios; Leadership / Liderança; Team Management / Gestão de
  equipes; Financial Analysis / Análise financeira; Marketing Strategies / Estratégias de marketing;
  Negotiation / Negociação; Problem Solving / Resolução de problemas.

Each institution's name is the link to its site, at today's address. Its logo stays, as decoration
beside the name (`alt=""`, no link of its own). The English texts are today's, except for the name
of Unisinos, which was wrong ("Universidade do Rio do Vale dos Sinos").

### Certificates
Heading: "Certificates" / "Certificados". Each certificate shows its name, which is the link to it,
then issuer and year ("Alura, 2025"). The name is as issued, in both languages of the site. The
address of each is today's, from `core/content/certificates.ts` at 50fcf49.

**Highlighted**: four groups, 11 certificates, in this order. All are from Alura, 2025, in
Portuguese, except the last of Angular.

| Group | Certificates |
|---|---|
| Angular | Angular: gerenciando estado com Signals |
| | Angular: explorando testes de unidade e integração |
| | Angular: evoluindo com formulários e roteamento |
| | Angular: ciclo de vida |
| | Angular & NodeJS - The MEAN Stack Guide (Udemy, 2023, in English) |
| Node.js | Node.js: criando uma API Rest com Express e MongoDB |
| | Node.js e terminal: dominando o ambiente de desenvolvimento front-end |
| | Node.js: testes unitários e de integração |
| Nest.js | Nest.js: criando uma API Restful |
| | Nest.js: Persistindo dados com TypeORM e PostgreSQL |
| Docker | Docker: criando e gerenciando containers |

**The other 12**, in this order, under "Other certificates" / "Outros certificados":

| Certificate | Issuer, year | Language |
|---|---|---|
| Typescript: construção de uma API com tipagem segura | Alura, 2025 | pt-BR |
| Advanced CSS and Sass: Flexbox, Grid, Animations and More! | Udemy, 2023 | en |
| The Complete ChatGPT Web Development Code Along - Javascript | Udemy, 2023 | en |
| Leadership: Practical Leadership Skills | Udemy, 2022 | en |
| Feedback - A arte de dar e receber feedbacks mais efetivos | Udemy, 2022 | pt-BR |
| Curso de Extensão - Java | Unisinos, 2022 | pt-BR |
| Git Complete: The definitive, step-by-step guide to Git | Udemy, 2022 | en |
| JavaScript Basics for Beginners | Udemy, 2021 | en |
| Scrum for beginners + Scrum Master Certification Preparation | Udemy, 2021 | en |
| C# Basics for Beginners: Learn C# Fundamentals by Coding | Udemy, 2021 | en |
| Dell Product Design Program | Unisinos, 2021 | en |
| O Guia Definitivo para Desenvolvimento de Jogos com Unity | Udemy, 2020 | pt-BR |

**See all.** After the four groups, a `<button type="button">`: "See all 23 certificates" / "Ver
todos os 23 certificados".
- It opens and closes the other 12, which come right after it. Its text stays the same;
  `aria-expanded` and an arrow (SVG, hidden from assistive technology) show the state.
- Closed: at every opening of the page. The 12 are then not in the page at all, so they are neither
  read nor Tab stops. Opening or closing leaves the focus on the button.
- The number is counted, not written by hand: highlighted plus others, so 11 + 12 = 23.

### Look
In px, for the simulation. It follows the skills and the experience. Colors are tokens. "A by B"
means rows, then columns.

| Part | Values |
|---|---|
| Both sections | `background`, as today; `max(5vw, 20px)` at the sides |
| Column | at most 1200, centered |
| Space above, below | degrees 96 and 0; certificates 72 and 104 |
| Headings (`h2`) | `clamp(32px, 4.4vw, 52px)`, line 1.05, weight 800, -0.02em, `textStrong` |
| Heading to list | 40 |
| Lists of rows | no markers; line of 1.5 in `border` above each row and below the last |
| Each row | flex, wraps, gap 12 by 64 |
| Its two sides | side 1 `flex: 1 1 240px`; side 2 `flex: 999 1 560px`, `min-width: 0` |
| Up to 600 wide | `overflow-wrap: anywhere` |
| **Degree** row (`li`) | 32 above and below; top-aligned |
| Side 1 | column, 4 apart: logo, years, institution |
| Logo | tile of 144 by 72, `logoTileLight`, radius 8, 12 inside, 8 more below; image fits whole |
| Years | 16, line 1.5, `textMuted`, digits of equal width |
| Institution (link) | 16, line 1.5, weight 500; colors as the certificate's link |
| Side 2 | column, 14 apart: course, description, tags |
| Course (`h3`) | 22, line 1.25, weight 700, -0.02em, `text` |
| Description (`p`) | 17, line 1.55, at most 75ch, `text` |
| Tags (`ul`) | as the experience's: 4 more above, no markers, wrap, 8 apart |
| Each tag | 14, weight 500, `text`; 5 by 12 inside; 1.5 in `borderStrong`; radius 6 |
| **Certificate** row (`li`) | 24 above and below; aligned by baseline |
| Side 1: group (`h3`) | 18, line 1.4, weight 700, -0.01em, `text` |
| Side 2: certificates (`ul`) | column, 12 apart, no markers |
| Each certificate (`li`) | flex, wraps, by baseline, gap 2 by 24: name `999 1 320px`, min 0; then |
| | issuer and year `1 1 128px` |
| Name (link) | 17, line 1.5, weight 500, `textStrong`; as wide as its text |
| | underline in `primary`, 4 below the text; on hover `primaryHover` |
| Issuer and year | 16, line 1.5, `textMuted`; normal digits, or the comma stands apart |
| Button | 24 below the groups, at the left, as wide as its text; at least 48 high |
| | 8 by 24 inside; 2 in `borderStrong`; radius 8; no fill, `surfaceRaised` on hover |
| Button text | 16, line 1.5, weight 700, `textStrong`; the arrow, 20 by 20, is 8 after it |
| Arrow | line of 2 in the text's color; points down when closed, up when open; no transition |
| The other 12 | 24 below the button; one row like a group's, with lines above and below |

No token is added, and every color pair here already has a contrast row.

### Constraints
The mechanism is otherwise free:
- The texts are two new typed sets in `core/content/`, `RESUME_EDUCATION_TEXTS` in
  `resume-education-texts.ts` and `RESUME_CERTIFICATES_TEXTS` in `resume-certificates-texts.ts`.
  They hold no markup and import nothing from the page, so `resume-pdf` can use them.
- What changes with the language is `TranslatedText` (ADR 0004). A tag that is the same in both may
  be a plain string. The components read the sets directly, with no service or promise.
- Each section's outer element has the page's language as its `lang`. Inside, only the links have
  their own, in both languages of the site: `pt-BR` for institutions, and each certificate's own.
- Links open in a new tab, as today. No new dependency.

### Removed
Uses searched 2026-12-30. Nothing outside this entry uses these, except `app.config.spec.ts`:
- `cv/cv-education/cv-education-item/` and `cv-education-certificate/`, and the sort control.
- `core/services/education.service.ts`; `core/models/education.ts` and `certificate.ts`;
  `core/content/education.ts` and `certificates.ts`; with them the unused `icon` of each degree.
- In `public/assets/images/cv/`: `alura_logo.jpeg`, `udemy_logo.jpeg` and `unisinos_logo.jpeg`.
- `src/styles.css`: lines 77-81 and the blank line after (headings inside links), and line 131
  (`select`).

**Stays, because other code uses it**: `app-tag`, `appFadeIn` and its styles, `.container`,
`.container-sec`, and `testing/deferred.ts`. Also `logoTileLight`, `fiap.png`, `unisinos.png` and
`ufrgs.png`, used by the degrees.

## Out of scope
- `resume-pdf`: the download. It will read the sets made here.
- `resume-experience`, `resume-skills`, `resume-summary`: their sections do not change.
- The page's banner title and next-page block: they stay in English, as today.
- `steady-pages`: the fade-in elsewhere and the 3 px of sideways scroll at 320 px.
- Icon names that no tag uses any more (Node.js, JavaScript, React, Next.js, Ionic, MySQL).
- Checking that each certificate's address still opens. `site-header`: the menu. Deploying:
  `/quest-ship`.

## Acceptance criteria
1. **Texts.** `/resume` shows the English texts and `/pt/resume` the Portuguese ones, exactly and in
   the order above, when opened directly and after changing language without a reload. The order of
   the page is summary, skills, experience, degrees, certificates. Each of the 3 + 23 links has
   today's address. There is no sort control.
2. **Structure and motion.** Degrees: one `h2`, then one list of three items, each with a logo,
   years and institution, one `h3`, one `p` and one `ul` of tags. Certificates: one `h2`, one list
   of four items, each one `h3` and one `ul`, then the button; when open, also one `h3` and one `ul`
   after it. The only image files are the three logos. Neither section has a fade-in, animation or
   transition.
3. **See all.** At first the button has `aria-expanded="false"`, 11 certificates show, and the page
   has none of the other 12. A click makes it `true` and shows all 23; another returns to the first
   state. It is a native button, so Enter and Space work, and the focus stays on it. The number in
   its text equals the certificates shown when open. Closed, the Tab stops of the two sections are 3
   institutions, 11 certificates and the button; open, 12 more follow the button.
4. **Language marking.** The nearest `lang` around each certificate's name is the language listed
   above, and around each institution's name `pt-BR`, on both addresses. Around every other text of
   the two sections it is `pt-BR` on `/pt/resume` and `en` on `/resume`.
5. **Built site, checked by an agent.** After `npm run build`, in a browser, on `/resume` and
   `/pt/resume` at 1280x800, 768x1024, 375x667 and 320x568, closed and open:
   - Sizes, colors, order and spacing match the Look table.
   - Each text has at least 4.5:1, or 3:1 if large. None is cut or overlaps, also with the text at
     200%, and the sections cause no horizontal scroll.
   - By keyboard alone, the button opens and closes the list, and each focus outline shows whole.
   - The rest of the Résumé looks as before, and so do `/`, `/about` and `/projects`.

   The result and the screenshots are reported at the Checkpoint; it is not a permanent test.
6. **Checks and documents.** `npm run typecheck`, `npm run check-code`, `npm run build` and the full
   suite exit with 0. Everything under "Removed" is gone, and a search finds no use of it. Existing
   tests change only as listed below. These are updated:
   - `docs/architecture.md`: lines 10-11 (sort control), 37-42 (four content files become two; the
     sets of texts), 80-81 (certificate order), 126-129 (translated parts), 131-136 (degrees and
     certificates are settled) and 139-140 (content read with no service).
   - `docs/codemap.md`: lines 4 (date) and 33 (CV: no more models, directives or tag).
   - `docs/accessibility.md`: lines 23-24 (certificate order) and the results of criterion 5, after
     line 69.
   - `docs/conformance.md`: notes 6 (line 80), 13 (line 100, size of `src/styles.css`) and 29 (lines
     137-138), the parts of this entry, now done. The file is at its limit of 150 lines.
   - `docs/feature-backlog.md`, `steady-pages`: the certificates' height (2618 px) leaves it.
   - `README.md`: line 35 names two models that go; it names `portfolio-item.ts` instead.
   - `guilds/stack/ui.md`, lines 51-52: the example of the certificate order goes; the rule stays.

### Existing tests
Baseline: 866 passing, 0 failing (2026-12-30, on 50fcf49). 26 tests go: 7, 10, 6 and 3, in the order
of the first four items.

- **`education.service.spec.ts`** (7): deleted with the service. The exact texts and addresses of
  criterion 1 replace its checks of the content.
- **`cv-education.component.spec.ts`** (10): all go, since they use the service, invented data, the
  old parts and the sort control. The file is rewritten for the degrees.
- **`cv-education-item.component.spec.ts`** (6): deleted with its component. The white tile behind
  the logos (lines 79-92) stays asserted, in the new spec of the degrees.
- **`cv-education-certificate.component.spec.ts`** (3): deleted with its component. The white name
  with a yellow underline (lines 60-76) stays asserted, in the new spec of the certificates.
- **`app.config.spec.ts`**, lines 10-11, 14-23, 47-52, 60-66 and 70-80: the degree that arrives late
  becomes an invented project from `PortfolioService.getPortfolioItems`, on `/projects`. The page's
  element is `app-portfolio`. A project's title may show only on hover, so the test looks for its
  card (`.portfolio-item__container`) with the invented image. It still asserts that `appConfig`
  alone shows data that arrives after the page has settled: page there, data absent, then shown.
- **`app.portuguese.spec.ts`**, lines 70-85: the comparison also leaves out the two components.
- **`app.portuguese.spec.ts`**, lines 118-123 and 142-149, for `/pt/resume` only: the outermost
  marked elements are exactly five, all `pt-BR`: summary, skills, experience, degrees, certificates.
  Marks inside the last two are asserted by criterion 4. Other pages keep their assertion.
- **`app.texts.spec.ts`**, lines 180-197: at `/pt/resume`, the texts of the two components are
  `pt-BR` too. On both addresses, their links are left out here and asserted by criterion 4. All
  other texts keep their assertion.
- **`cv-experience.component.spec.ts`**, lines 13-15 and 125-141: the same change as in
  `app.texts.spec.ts`. The texts still outside, such as the banner, are still asserted as `en`.
- **`translations.spec.ts`**, lines 4-24: the two sets are imported and join the object checked.

In these tests, find the sections by component, not by `lang`: otherwise a missing `lang` would
pass. Read, and expected to pass unchanged: `cv.component.spec.ts`, the specs of the summary and
skills, `look.spec.ts`, `tokens.spec.ts`, `find-loose-styles.spec.ts`,
`homepage-experience.component.spec.ts`, and the icon, tag, route and language-link specs. If
another assertion fails, stop and report; do not edit it.

## Edge cases
- **MEAN certificate**: it names Angular and Node.js. It shows once, under Angular, and counts once.
- **"Typescript", "NodeJS", "Rest"**: spelled as issued, unlike the skills. Not corrected.
- **Changing language with the list open**: the other page starts closed.
- **Closing with the page scrolled down**: the button is above the list, so nothing above it moves.
- **Find in page and print**: while the list is closed, the browser finds and prints only the 11.
- **Width**: calculated, not measured. Side by side from about 960 px; below it, side 1 is above
  side 2. Issuer and year are beside the name from about 525 px, and below it on phones.
- **Text at 200%**: rows and the button grow, and texts wrap. Up to 600 px, a long word may break.
- **A logo that does not load**: its tile stays, empty, and the institution's name is below it.
- **`http://` address**: "Git Complete" links to `http://ude.my/...`. It is kept as it is today.
- **Global styles**: `h2`, `h3`, `p`, `a`, `img` and `rem` have their own values in
  `src/styles.css`. The sections keep the values of the table.
- **Query string or fragment** (`/resume?x=1`, `/pt/resume#top`): ignored, as today.

## Open questions / assumptions
Approved by the developer on 2026-12-30, after a simulation on the built site: the choices below,
the texts and the look. `docs/approved/site-texts.md`, line 110, already had the three degrees, the
four technologies highlighted, and the others behind "ver todos".

- **Portuguese texts** of the degrees are new, written here. Course names have capitals, as names.
- **2025 – 2026**: nothing says whether the FIAP course is finished. Only the years show.
- **Tags** are kept and translated, because the site already has them. The generic ones of UFRGS
  ("Problem Solving", "Leadership") are the kind `resume-experience` removed. Alternative: drop
  them.
- **Tags lose their icons**, like the rest of the Résumé.
- **Issuers' logos leave**; issuer and year are text. Set aside: keeping a round logo for each.
- **The logo is no longer the link**: the institution's name is, so the link has a clear name.
- **The button's text does not change when open.** Set aside: "Show fewer" / "Ver menos".
- **Certificates are their own section**, with a heading as large as the others. Today they are a
  smaller heading inside "Education".
- **One Brief for both parts.** Degrees and certificates could ship apart, so the size rule calls
  for a split. Kept whole, as in the backlog entry: they share the service, block and tests removed
  here, and a split would edit the same tests twice.
