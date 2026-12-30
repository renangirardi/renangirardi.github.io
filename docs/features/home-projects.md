# Home projects

## Context
The Quest Brief asks Home to highlight Dell, Guildhall and Storva, and also to show Pantry Planner
and Sticker Story. This entry adds that section, in both languages, right after the opening. It
replaces a half-built section with sample content that was never switched on.

## Scope
**Texts.** English is the design's. The Portuguese paragraphs are cut from the approved, longer
ones. The developer approved every Portuguese text below on 2026-12-30.

| Part | English | Portuguese |
|---|---|---|
| Heading | Selected work | Projetos em destaque |
| Guildhall roles, in order | Product, Architecture, Code, Tests, Review, Deploy, Docs | Produto, Arquitetura, Código, Testes, Revisão, Publicação, Documentação |
| Next to each role | Approved | Aprovado |
| Guildhall and Storva link | View code | Ver código |
| Pantry Planner link | See project | Ver projeto |

**Dell Technologies**, then the tags Angular, Node.js, Express, MongoDB, Adobe Target:
> I design and build internal tools for test monitoring and management. I also develop A/B tests
> for Dell’s global e-commerce and act as focal point between development, QA and performance
> analysis.

> Projeto e desenvolvo ferramentas internas de monitoramento e gestão de testes. Também desenvolvo
> testes A/B para o e-commerce global da Dell, como ponto focal entre desenvolvimento, QA e análise
> de resultados.

**Guildhall**, two paragraphs, then the tags Node.js, CLI, Claude Code. Agents, in order: Herald,
Loremaster, Artificer, Sentinel, Warden, Quartermaster, Scribe:
> A command-line tool that sets up a project for work with AI agents. It installs 11 sets of
> engineering standards and seven agents, each with its own role.
>
> Nothing moves forward until I approve each step, so speed never replaces review.

> Uma ferramenta de linha de comando que prepara um projeto para o trabalho com agentes de IA. Ela
> instala 11 conjuntos de padrões de engenharia e sete agentes, cada um com um papel.
>
> Nada avança sem a minha aprovação em cada etapa, para que a velocidade nunca substitua a revisão.

**Storva**, then the tags Next.js, React, TypeScript, IndexedDB:
> A gym workout tracker that installs on the phone and works fully offline. I plan workouts, record
> each set, time my rests and follow my progress. All data stays on the device.

> Um app de treinos de academia que se instala no celular e funciona sem internet. Nele eu monto
> treinos, registro cada série, cronometro descansos e acompanho minha evolução. Os dados ficam só
> no aparelho.

**Pantry Planner** and **Sticker Story**, without tags:
> An Android app that sorts the shopping list in the order of the store’s aisles.

> Um app Android que ordena a lista de compras pelos corredores da loja.

> A web app that turns children’s chores into a game. My final degree project, built on my own with
> Angular and Node.js.

> Um app web que transforma as tarefas das crianças em jogo. Meu projeto final da faculdade, feito
> sozinho com Angular e Node.js.

"e-commerce" uses the design's non-breaking hyphen (U+2011). A plain one, first asked for here, split
the word at the end of a line. The font files lack U+2011, so the browser draws it with another font.
Names and tags are the same in both languages.

**Images**, in `public/assets/images/homepage/`; the first three are copied unchanged from the
project's shared files (`storva-session.png`, `pp-shop.png`, `pp-list.png`):

| File | Size | Alternative text, English / Portuguese |
|---|---|---|
| `storva-workout.png` | 780x1600 | Storva workout screen with two of three bench press sets done / Tela de treino do Storva com duas de três séries de supino feitas |
| `pantry-planner-shopping.png` | 408x836 | Shopping list sorted by aisle / Lista de compras ordenada por corredor |
| `pantry-planner-list.png` | 408x836 | Editing a shopping list / Edição de uma lista de compras |
| `portfolio-sticker-story.png`, already there | 500x500 | Sticker Story screens: login, activities and sticker collection / Telas do Sticker Story: login, atividades e coleção de figurinhas |
| A/B drawing, `role="img"`, made with styles | — | Two versions of the same product page, A and B / Duas versões da mesma página de produto, A e B |

**Links**, real `<a>` elements that open in the same tab. The accessible name is the visible label,
a colon and the project ("View code: Guildhall"), given with `aria-label`:
- Guildhall: `https://github.com/renangirardi/guildhall`.
- Storva: `https://github.com/renangirardi/storva`.
- Pantry Planner: `/projects/pantry-planner`, or `/pt/projects/pantry-planner`, without a reload.
- Dell and Sticker Story have none, and nothing links to the Storva app.

**Look**, from `docs/approved/design/Main.dc.html`, section `projects` (lines 42-50), in px.
"A by B" apart means rows, then columns; "line" is the line height. Colors are tokens:

| Part | Values |
|---|---|
| Section | page background; space 96 above and below, `max(5vw, 20px)` at the sides; column of at most 1200, centered, 32 between parts |
| Heading (`h2`) | `clamp(32px, 4.4vw, 52px)`, line 1.05, weight 800, spacing -0.02em |
| Large cards | radius 18; inside `clamp(28px, 4.4vw, 60px)`; parts side by side, wrapping, 36 by 56 apart; `surface` (Dell), `surfaceRaised` (Guildhall), `surfaceWarm` (Storva) |
| Their text side | from 380 wide, 18 between parts; `h3` `clamp(28px, 3.2vw, 40px)`, line 1.08, weight 800, spacing -0.015em |
| Paragraphs | 17, line 1.55, at most 60ch |
| Tags | 14, weight 500, inside 5 by 12, radius 6, border 1.5, 8 apart; no icon |
| Links | 17, weight 700, `primary`, underline 4 below, at least 44 high |
| A/B drawing | from 340 wide, two columns 18 apart; letters 30, weight 900; blocks as in the design |
| Agent list | from 380 wide, left of the text; each row 11 above and below, with a 1.5 thick divider under it; name 18 bold, role 16 `textSoft`, "Approved" 14 with a 20 px `primary` check |
| Storva phone | window 500 high, from 320 wide, cut at the card's bottom edge; phone at most 300 wide, inside 9, radius 34 (image 25), border 1.5 |
| Small cards | from 340 wide, 48 by 32 apart, 14 between parts, 24 more above; `h3` 28, line 1.1, weight 800; picture 340 high, radius 18 |
| Pantry Planner picture | `surfaceRaised`, inside 40/20/0; two phones `min(46%, 210px)` wide, 20 apart, the second 44 lower |
| Sticker Story picture | fills its frame, cropped, brightness 0.74 |

**Colors with no token.** Three are added, for decoration only. No text is drawn in or on them, so
they need no contrast row; every text pair here already has one:

| Token | Value | Used for | Design values it stands for |
|---|---|---|---|
| `decoration` | `#276665` | version B's image, text lines, A's button, agent list lines | `#276665` `#3a5f63` `#3b6d6e` `#1f4d50` |
| `borderWarm` | `#8a7a4a` | Storva's tag borders | `#8a7a4a` |
| `deviceEdge` | `#59696b` | phone borders | `#59696b` |

Reused: `border` for `#153c41`, `textSoft` for `#d3e6e1` and `#cfe6df`, `footer` for `#05080a`,
`borderStrong` for `#6fa79c`, `onPrimary` for `#0b2226`.

**Removed**: `homepage-portfolio/` with its spec; `showPortfolio`, the element with the nameless
attribute, and imports left unused in `homepage.component.*`; in `src/styles.css`, the two
`.portfolio__latest-works` rules and `.quaternary-background`, which only that element named; and
the images `porfolio-personal-website.png` and `coming-soon.png`.

Constraints; the mechanism is otherwise free:
- One component, `app-homepage-projects`, between the opening and the introduction. Its texts are a
  `TranslatedText` set in `core/content/` (ADR 0004), added to `translations.spec.ts`. One `lang`,
  on its outer element, and none inside.
- Guildhall's text comes before the agent list in the page's code, so its heading is read first;
  the list still shows on the left, or below the text on narrow screens, as in the design.
- No fade-in: it needs 30% of a block on screen and this section is 2400 to 4400 px tall.
- The component's CSS stays under the build's 8 kB error limit. No new dependency.

## Out of scope
- Turning Pantry Planner's page into a case, and the design's label "Read the case": `project-page`.
- Code links on project pages: `project-code-links`. The Projects page: `projects-page`.
- Pages for Dell, Guildhall, Storva and Sticker Story: `dell-page`, `guildhall-page`, `storva-page`
  and `sticker-story-page`. Until then their cards link to no page of the site.
- The other Home sections: `home-approach` and `home-experience`. The menu: `site-header`.
- Fade-in and image dimensions elsewhere: `steady-pages`.
- Changing the shared `app-tag`, which has an icon and is larger. Deploying: `/quest-ship`.

## Acceptance criteria
1. **Texts.** The section is right after the opening. `/` shows the English texts and `/pt` the
   Portuguese ones, in the order Dell, Guildhall, Storva, Pantry Planner, Sticker Story, when opened
   directly and after changing language without a reload. Its headings are one `h2` and five `h3`.
2. **Links.** The section has exactly three links and no other Tab stop, with the destinations and
   accessible names above in each language. Pantry Planner's opens the project page.
3. **Language marking.** On `/pt`, the nearest `lang` around every text of the section is `pt-BR`;
   on `/` it is `en`. Home texts outside the opening and this section stay `en` on both.
4. **Images and motion.** The four images load from the site's own address, with the alternative
   text of the page's language, `width`, `height` and `loading="lazy"`, and none is distorted. The
   A/B drawing has its label, and its contents are hidden from assistive technology. The section has
   no fade-in, animation or transition.
5. **Built site, checked by an agent.** After `npm run build`, in a browser, on `/` and `/pt` at
   1280x800, 768x1024, 375x667 and 320x568:
   - Sizes, colors, order and spacing match the Look table, and screenshots match the design.
   - Each text has at least 4.5:1, or 3:1 if large. None is cut or overlaps, the page has no
     horizontal scroll, and each link's focus outline shows whole.
   - Nothing moves when the images arrive, and the opening and the sections below look as before.

   The result and the screenshots are reported at the Checkpoint; it is not a permanent test.
6. **Checks and documents.** `npm run typecheck`, `npm run check-code`, `npm run build` and the full
   suite exit with 0. Everything under "Removed" is gone, and a search finds no use of it in `src/`.
   Existing tests change only as listed below. These are updated:
   - `docs/architecture.md`: line 81 goes; risk 3 says that the projects section is translated too.
   - `docs/conformance.md`: note 34 is done; note 13 gets the current size of `src/styles.css`.
   - `docs/accessibility.md`: line 24 no longer lists the switched-off section; the results of
     criterion 5 are added.
   - `docs/codemap.md`: its date line, and any dependency that changes.
   - `docs/feature-backlog.md`: this entry loses its known defect, and `project-page` gains the
     change of Home's label to "Read the case".

### Existing tests
Baseline: 652 passing, 0 failing (2026-12-30, on 8b933f1). These change:

- **`homepage-portfolio.component.spec.ts`**: deleted with its component, 3 tests.
- **`app.portuguese.spec.ts`**, lines 64-72, 91 and 96: the contents compared between `/` and `/pt`
  now leave out this section as well as the opening. The rest must still be equal.
- **`app.portuguese.spec.ts`**, lines 106-112, for `/pt` only: the parts marked with another
  language are now the opening and this section, in that order, both `pt-BR`. Lines 105, 113-120
  and 122 stay.
- **`app.texts.spec.ts`**, lines 183-189, for `/pt` only: this section's texts are `pt-BR` too.
- **`translations.spec.ts`**, line 9: the new set joins the object checked. The assertion stays.

Checked, and expected to pass unchanged: the button table of `app.portuguese.spec.ts` (lines
170-183), since the section has no `app-button`; its links test (135-143), since the new internal
link stays under `/pt`; `homepage.component.spec.ts`; `homepage-opening.component.spec.ts`, with
"See projects" leading to `/projects`; `look.spec.ts`; and `tokens.spec.ts`. If another assertion
fails, stop and report; do not edit it.

## Edge cases
- **An image fails or is slow**: its frame keeps its size, and the texts and links stay in place.
- **Narrow screens**: each card becomes one column. At 320 px both Pantry Planner phones still fit.
- **Text at 200% zoom**: cards grow; no text is cut. Only the pictures are cropped, by design.
- **Global styles**: `p`, `h2`, `h3` and `img` have their own sizes in `src/styles.css`, and `rem`
  changes at two widths. The section keeps the design's values.
- **Query string or fragment** (`/?x=1`, `/pt#top`): ignored, as today.

## Open questions / assumptions

### Confirmed by the developer (2026-12-30)
- **The Portuguese texts** above, alternative texts included.
- **"See project" / "Ver projeto"** instead of "Read the case", until that page is a case.
- **"See projects" in the opening stays leading to `/projects`**, not to this section. Set aside:
  scrolling here, as in the design, which would hide the way to the full list.
- **GitHub links open in the same tab**, as in the design. The site's other external links open a
  new one; that was set aside because a new tab without notice can confuse.
- **Quest Brief, line 85**, records the nameless attribute as a defect. Proposed: note there that
  this entry fixed it. The Quest Brief changes only with the developer's yes.

### Assumptions
- The merged colors differ slightly from the design. The most visible is Guildhall's tag border,
  a little darker.
- The screenshots stay in English on `/pt`: they show the apps as they are.
- The three new images become public with this entry, as the developer allowed. Their metadata
  was inspected and holds no personal data, only a content-credentials record, as in the logo.
- One Artificer pass: one section, one component, six criteria, no new route or module. The two
  small cards could ship apart, but they share the same component, texts, tests and checks.
