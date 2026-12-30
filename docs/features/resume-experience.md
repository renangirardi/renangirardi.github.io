# Résumé experience

## Context
The Quest Brief wants a résumé that can be read on the site in both languages, for a Senior
Fullstack Engineer. The Résumé page still lists four jobs, in English only, without the senior
role at Dell or Decision IT. This entry replaces that list. It touches `core/` (content, services
and models), the `cv/` page and `src/styles/`.

## Scope
**Texts**, approved by the developer on 2026-12-30. A line break inside a text below is one space.
Periods have an en dash with a space on each side. "e‑commerce" and "e‑mail" have the non-breaking
hyphen (U+2011), and "Dell’s", "clinic’s" and "company’s" the curly apostrophe. Companies and
technologies are the same in both languages. Heading: "Experience" / "Experiência".

Six jobs, in this order. Under each: what he did, in English and in Portuguese, then technologies.

**1. Dell Technologies**, Apr 2026 – now / abr 2026 – hoje.
Senior Software Engineer / Engenheiro de software sênior.
- EN: Design and build internal tools for test monitoring and management with Angular, Node.js,
  Express and MongoDB.
- EN: Develop A/B tests for Dell’s global e‑commerce with JavaScript and Adobe Target.
- EN: Act as focal point between development, QA and performance analysis.
- PT: Projeto e desenvolvo ferramentas internas de monitoramento e gestão de testes com Angular,
  Node.js, Express e MongoDB.
- PT: Desenvolvo testes A/B para o e‑commerce global da Dell com JavaScript e Adobe Target.
- PT: Sou o ponto focal entre desenvolvimento, QA e análise de resultados.
- Technologies: Angular, Node.js, Express, MongoDB, JavaScript, Adobe Target

**2. Dell Technologies**, Sep 2021 – Apr 2026 / set 2021 – abr 2026.
Software Engineer / Engenheiro de software.
- EN: Built internal test tools with REST APIs and CI/CD, which increased team productivity and
  operational visibility.
- EN: Developed A/B tests for Dell’s global e‑commerce platforms and coordinated development, QA and
  performance analysis as their focal point.
- EN: Ran UX research, interface design and usability testing for internal platforms.
- PT: Desenvolvi ferramentas internas de teste, com APIs REST e CI/CD, que aumentaram a
  produtividade do time e a visibilidade da operação.
- PT: Desenvolvi testes A/B para as plataformas globais de e‑commerce da Dell e coordenei
  desenvolvimento, QA e análise de resultados como ponto focal.
- PT: Fiz pesquisa de UX, design de interface e testes de usabilidade para plataformas internas.
- Technologies: Angular, TypeScript, JavaScript, Node.js, Express, MongoDB, Adobe Target

**3. Dell Technologies**, Sep 2020 – Sep 2021 / set 2020 – set 2021.
Digital Product Design Intern / Estagiário de design de produto digital.
- EN: Developed a WordPress portal for product designers, with learning materials and shared
  resources.
- EN: Contributed to front-end projects, email marketing, wireframes and UI/UX documentation.
- EN: Received intensive training in UI, UX, agile, prototyping and human-centered design.
- PT: Desenvolvi um portal em WordPress para designers de produto, com materiais de estudo e
  recursos compartilhados.
- PT: Contribuí com projetos de front-end, e‑mail marketing, wireframes e documentação de UI/UX.
- PT: Recebi treinamento intensivo em UI, UX, métodos ágeis, prototipação e design centrado no ser
  humano.
- Technologies: WordPress, Figma

**4. Da Vinci Odontologia**, Sep 2016 – Jul 2020 / set 2016 – jul 2020.
Co-founder / Cofundador.
- EN: Led the clinic’s management, marketing and client relationships.
- EN: Developed and maintained its website in WordPress, with SEO to improve search rankings.
- EN: Managed Google Ads campaigns, using metrics and reports to guide decisions.
- PT: Cuidei da gestão da clínica, do marketing e do relacionamento com clientes.
- PT: Desenvolvi e mantive o site em WordPress, com SEO para melhorar a posição nas buscas.
- PT: Gerenciei campanhas no Google Ads, com métricas e relatórios para orientar as decisões.
- Technologies: WordPress, Google Ads

**5. CUP Business Consulting**, Dec 2013 – Jul 2017 / dez 2013 – jul 2017.
Consultant / Consultor.
- EN: Advised small businesses on marketing, operations and technology.
- EN: Created and maintained client websites and managed their Google Ads campaigns.
- EN: Ran workshops and training on digital marketing.
- PT: Prestei consultoria em marketing, operações e tecnologia para pequenas empresas.
- PT: Criei e mantive sites de clientes e gerenciei suas campanhas no Google Ads.
- PT: Dei workshops e treinamentos de marketing digital.
- Technologies: WordPress, Google Ads

**6. Decision IT**, Mar 2010 – Nov 2013 / mar 2010 – nov 2013.
Marketing Analyst / Analista de marketing.
- EN: Created and maintained the company’s website and blog in WordPress.
- EN: Managed social media and created print, digital and video content.
- EN: Planned and ran events and promotional campaigns.
- PT: Criei e mantive o site e o blog da empresa em WordPress.
- PT: Gerenciei redes sociais e criei conteúdo impresso, digital e em vídeo.
- PT: Planejei e executei eventos e ações promocionais.
- Technologies: WordPress

**Look**, from the simulation, in px. It follows Home's experience section and the tags of Home's
projects. "A by B" apart means rows, then columns; "line" is the line height. Colors are tokens:

| Part | Values |
|---|---|
| Section | `surface`, as today; space 96 above, 104 below, `max(5vw, 20px)` at the sides |
| Layout | column of at most 1200, centered; 40 between heading and list |
| Heading (`h2`) | left; `clamp(32px, 4.4vw, 52px)`, line 1.05, weight 800, -0.02em, `textStrong` |
| List (`ol`) | no markers; a 1.5 thick `border` line above each job and below the last |
| Each job (`li`) | 32 above and below; two sides, top-aligned, wrapping, 12 by 64 apart |
| Side 1 | from 240 wide; period, then company, 4 apart |
| Period, company | 16, line 1.5, `textMuted`, digits of equal width |
| Side 2 | from 560 wide, narrower if the screen is; takes nearly all the spare width; 14 apart |
| Job title (`h3`) | 22, line 1.25, weight 700, -0.02em, `text` |
| What he did (`ul`) | disc markers, 20 indent, 8 apart; 17, line 1.55, at most 75ch, `text` |
| Technologies (`ul`) | no markers; 4 more above; wrapping, 8 apart |
| Each technology | 14, weight 500, `text`; 5 by 12 inside; 1.5 `borderStrong` border, radius 6 |

No token is added, and every color pair here already has a contrast row.

**Removed**, each with no other use in `src/`, `public/` or `scripts/` (searched 2026-12-30):
- `cv/cv-experience/cv-experience-item/`, with its spec.
- `core/services/experience.service.ts`, with its spec; `core/models/experience.ts`, with its
  `icon` field; and `core/content/experience.ts`.
- In `public/assets/images/cv/`: `dell_logo.png`, `davinciodontologia_logo.png` and
  `cupconsultoria_logo.png`. The published site on `gh-pages` has its own copies.
- The token `logoTileDark`, with its contrast row. The comment above it in `tokens.ts` (line 26)
  is reworded for `logoTileLight`, which stays.
- From the page: company logos, cities, generic skills such as "Problem Solving", and the repeated
  or vague sentences.

**Stays, because other code uses it**: `app-tag`, `appFadeIn` and the fade-in styles, `.container`,
`logoTileLight`, the other images in `cv/`, and the education service, model and content.

Constraints; the mechanism is otherwise free:
- `app-cv-experience` stays, in the same place on the page.
- The texts are a new typed set in `core/content/`, with `TranslatedText` for what changes with the
  language (ADR 0004). The component reads it directly, with no service or promise. The set holds
  no markup and imports nothing from the page, so `resume-pdf` can use it as its source.
- Home's `EXPERIENCE_TEXTS` does not change. A permanent test keeps the two lists in agreement.
- One `lang`, on the section's outer element, and none inside. No new dependency.

## Out of scope
- `resume-summary`: objectives and summary. `resume-skills`: skill bars and grouped technologies.
- `resume-certificates`: degrees, certificates, and the `icon` field of the education data.
- `resume-pdf`: the download. It will read the set made here.
- The page's banner title and its next-page block: they stay in English, as today.
- The neighbors' centered headings: they change in their own entries, so the page mixes both.
- `steady-pages`: fade-in elsewhere. `site-header`: the menu. Deploying: `/quest-ship`.

## Acceptance criteria
1. **Texts.** `/resume` shows the English texts and `/pt/resume` the Portuguese ones, exactly and in
   the order above, when opened directly and after changing language without a reload. The section
   is still between the summary and the education. It has no image, and no city.
2. **Structure, with no control.** One `h2`, then one `<ol>` of six items. Each has its period and
   company, one `h3` with the job title, a `<ul>` of three things he did, and a `<ul>` of
   technologies, in that order. There is no other heading, and no link, button or other Tab stop.
3. **Language marking and motion.** On `/pt/resume`, the nearest `lang` around every text of the
   section is `pt-BR`, and around every other text of the page contents `en`; on `/resume` all are
   `en`. The section has no fade-in, animation or transition.
4. **Both lists agree.** A permanent test checks that this set and Home's `EXPERIENCE_TEXTS` have
   the same job titles, in both languages, and the same companies, in the same order.
5. **Built site, checked by an agent.** After `npm run build`, in a browser, on `/resume` and
   `/pt/resume` at 1280x800, 768x1024, 375x667 and 320x568:
   - Sizes, colors, order and spacing match the Look table.
   - Each text has at least 4.5:1, or 3:1 if large. None is cut or overlaps, also with the text at
     200%, and the section causes no horizontal scroll.
   - The rest of the Résumé, and Home, look as before.

   The result and the screenshots are reported at the Checkpoint; it is not a permanent test.
6. **Checks and documents.** `npm run typecheck`, `npm run check-code`, `npm run build` and the full
   suite exit with 0. Everything under "Removed" is gone, and a search finds no use of it in `src/`.
   Existing tests change only as listed below. These are updated:
   - `docs/architecture.md`: the content list and services (lines 37-44, "five" files become four);
     line 77, risk 3 (lines 123-125) and risk 5 (lines 132-135), which no longer hold for this
     section; and risk 4 (lines 128-131), where the shape of jobs is now decided.
   - `docs/codemap.md`: its date line (4), and the CV page's row (line 34), which gains `content`.
   - `docs/accessibility.md`: the results of criterion 5, after line 49.
   - `README.md`: line 35 names `experience.ts` as an example of a model; it names `education.ts`.

   `docs/conformance.md` does not change: no row or note concerns this section, and `src/styles.css`
   keeps its size. Neither does `guilds/stack/`.

### Existing tests
Baseline: 736 passing, 0 failing (2026-12-30, on 3b2bac0). 21 tests go: 9, 5, 6 and 1, in the order
of the first four items.

- **`experience.service.spec.ts`** (9 tests): deleted with the service. Criterion 1's exact texts
  replace its checks of the real content.
- **`cv-experience.component.spec.ts`** (5 tests): all go, since they use invented jobs, the service
  and the old classes. The file is rewritten for criteria 1 to 3. "Shows data that arrives later"
  (lines 83-118) no longer applies: nothing arrives later.
- **`cv-experience-item.component.spec.ts`** (6 tests): deleted with its component.
- **`tokens.spec.ts`**, line 83: the `logoTileDark` row goes, and with it one test. The rest stays.
- **`app.config.spec.ts`**, lines 10-11, 14-23, 47-50 and 60-63: the late data becomes an invented
  degree from `EducationService.getEducationItems`, on the same page; `getCertificates` returns an
  empty list. In lines 67-77 only the names change. It still asserts that `appConfig` alone shows
  data that arrives after the page has settled: page there, data absent, then shown.
- **`app.portuguese.spec.ts`**, lines 64-78: the contents compared between languages also leave out
  `app-cv-experience`. Everything else on every page is still compared (line 102 stays).
- **`app.portuguese.spec.ts`**, lines 110 and 133-135, for `/pt/resume` only: exactly one part is
  marked with another language, the outer element of this section, as `pt-BR`. Lines 111-132 stay,
  and the other pages still have none.
- **`app.texts.spec.ts`**, lines 183-188: at `/pt/resume`, the texts inside `app-cv-experience` are
  `pt-BR` too. All other texts keep their assertion.
- **`translations.spec.ts`**, lines 4-18: the new set is imported and joins the object checked. The
  assertion stays.

Checked by reading, and expected to pass unchanged: `cv.component.spec.ts`, the specs of the
summary and education, `education.service.spec.ts`, `homepage-experience.component.spec.ts`,
`look.spec.ts`, and the route, title and language-link specs. If another assertion fails, stop and
report; do not edit it.

## Edge cases
- **Shared months and overlaps**: the first two jobs share Apr 2026, jobs 2 and 3 share Sep 2021,
  and jobs 4 and 5 overlap from Sep 2016 to Jul 2017. All correct: nothing is merged or computed.
- **Repeated company**: three jobs are at Dell. Each is its own item, with the company written.
- **Width**: from about 960 px the two sides are side by side; below it, period and company are
  above the job title.
- **Text at 200%**: rows grow and tags wrap. Up to 600 px wide, a long word, such as "Experiência",
  may break instead of leaving the screen, as on Home.
- **U+2011**: the site's font files lack it, so the browser may draw it with another font, as in
  Home's projects. "e‑commerce" and "e‑mail" never split at the end of a line.
- **Global styles**: `h2`, `h3` and `rem` have their own sizes in `src/styles.css`, and `rem`
  changes at two widths. The section keeps the values of the table.
- **Query string or fragment** (`/resume?x=1`, `/pt/resume#top`): ignored, as today.

## Open questions / assumptions

### Decided by the developer (2026-12-30)
- **All the texts above**, in both languages, after a simulation on the built site.
- **No company logos.** Set aside: keeping today's three, with none for Decision IT.
- **The senior role** uses the approved text about Dell, in the present tense: his LinkedIn has no
  description for it. He was asked for anything new in the role, and added nothing.

### Sources
- Job list and months: "Currículo" in `docs/approved/site-texts.md`, and his LinkedIn. Job titles in
  Portuguese: `home-experience`, approved on 2026-12-30.
- Job 1: the approved Dell text. Jobs 2 to 5: `core/content/experience.ts`, shortened. Job 5's
  client websites and Google Ads campaigns: his LinkedIn. Job 6: his
  LinkedIn (events, website and blog, social media, print, digital and video content, promotional
  actions); WordPress is from the approved summary.
- His LinkedIn text is not in the repository. He pasted it in the project on 2026-12-29, and the
  orchestrator checked these texts against it.

### Assumptions
- **Logos leave**: there is none for Decision IT, and the list reads the same without them.
- **Cities leave**: the site says Eldorado do Sul for Dell, and his LinkedIn Porto Alegre.
- Technologies are plain tags, as on Home, without the icons that `app-tag` shows.
- The width under "Edge cases" was calculated from the table, not measured.
- One Artificer pass: one section, one component, six criteria, no new route or module.
