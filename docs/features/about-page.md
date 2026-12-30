# About page

## Context
The Quest Brief wants About to be a short text with Renan's interests, the Cthulhu gallery and the
Instagram link. This entry replaces today's long story, in English only, with three short sections
in both languages. It touches `features/pages/about-me/`, `core/content/` and one tab title.

## Scope

### Sections
In this order, with nothing else between the header and the footer:
1. **Introduction**: the portrait, the page's only `h1`, and two paragraphs. Replaces the banner.
2. **Interests**: an `h2` and a `dl` of four, each a name (`dt`) and a text (`dd`).
3. **Cthulhu**: an `h2`, one paragraph with the Instagram link, then the 12 images.

### Texts
Word for word, with the curly apostrophes.

| Part | English | Portuguese |
|---|---|---|
| Tab title | Renan Girardi - About | Renan Girardi - Sobre (as today) |
| `h1` | About me | Sobre mim |
| Portrait's alternative text | Portrait of Renan Girardi | Retrato de Renan Girardi |
| Interests, `h2` | Outside of work | Fora do trabalho |
| Cthulhu, `h2` | Cthulhu, just for fun | Cthulhu, só por diversão |

Introduction, first paragraph:
> I was born in Porto Alegre, in the south of Brazil. I liked strategy and city-building games so
> much that I went to study business. Once I worked in the field, I saw that what fascinated me was
> the computer itself, and what could be built with it.

> Nasci em Porto Alegre, no sul do Brasil. Gostava tanto de jogos de estratégia e de construir
> cidades que fui estudar administração. Já trabalhando na área, percebi que o que me fascinava era
> o próprio computador e o que dava para criar com ele.

Introduction, second paragraph:
> In 2020, a game changed my course: Hellblade: Senua’s Sacrifice. It guides the player with almost
> no interface on the screen, and its behind-the-scenes video made me want to create digital
> experiences too. That year I moved my career to technology for good.

> Em 2020, um jogo mudou meu rumo: Hellblade: Senua’s Sacrifice. Ele guia o jogador quase sem
> interface na tela, e o vídeo de bastidores me deu vontade de criar experiências digitais também.
> Naquele ano, levei minha carreira de vez para a tecnologia.

| Interest | English text |
|---|---|
| Taekwondo | My sport today, after boxing, running, soccer, swimming and volleyball. |
| Books and movies | The Witcher books and The Lord of the Rings movies. |
| Music | Pink Floyd, Pearl Jam and Angra. |
| Games | Strategy and city building, and Eldritch Horror on the table. |

| Interest | Portuguese text |
|---|---|
| Taekwondo | Meu esporte hoje, depois de boxe, corrida, futebol, natação e vôlei. |
| Livros e filmes | Os livros de The Witcher e os filmes de O Senhor dos Anéis. |
| Música | Pink Floyd, Pearl Jam e Angra. |
| Jogos | Estratégia e construção de cidades, e Eldritch Horror na mesa. |

Cthulhu paragraph. Only `@ai.cthulhu` is a link; the full stop after it is not:
> I have used generative AI since 2022, and not only for work. With friends, I make images of
> Cthulhu, the monster from H. P. Lovecraft’s stories, in unlikely situations: at the supermarket,
> in famous movies or playing poker. They are on Instagram, at @ai.cthulhu.

> Uso IA generativa desde 2022, e não só no trabalho. Com amigos, crio imagens do Cthulhu, o monstro
> das histórias de H. P. Lovecraft, em situações improváveis: no supermercado, em filmes famosos ou
> jogando pôquer. Elas estão no Instagram, em @ai.cthulhu.

The link leads to `https://www.instagram.com/ai.cthulhu` in a new tab, as today, and gains
`rel="noopener"`, as the footer's link has.

### Look
In px, from the CSS of the simulation on the built site. Colors are tokens. "A by B" apart means
rows, then columns; "line" is the line height.

| Part | Values |
|---|---|
| Each section | edge to edge; 88 above and below, `max(5vw, 20px)` at the sides |
| Its column | at most 1200, centered |
| Backgrounds | introduction and Cthulhu `background`; interests `surface` |
| Introduction | portrait and texts side by side, aligned at the top, wrapping, 40 by 56 apart |
| Portrait frame | 200 by 236, never shrinks or grows, radius 14, `border` background |
| Portrait | 200 wide, starts 8 below the frame's top, cut at the frame's bottom |
| Introduction's texts | one column from 320 wide, narrower if the screen is; 24 between them |
| `h1` | `clamp(40px, 5.2vw, 64px)`, line 1.05, weight 800, spacing -0.02em, `textStrong` |
| Each `h2` | `clamp(32px, 4.4vw, 52px)`, line 1.05, weight 800, spacing -0.02em, `textStrong` |
| Introduction's paragraphs | `clamp(18px, 1.8vw, 21px)`, line 1.6, at most 62ch, `textSoft` |
| Cthulhu paragraph | 18, line 1.6, at most 62ch, `textSoft`; 24 below the heading |
| All paragraphs | `text-wrap: pretty` |
| Interests | 40 below the heading; as many equal columns as fit, 32 by 40 apart |
| Each interest | from 240 wide, narrower if the screen is |
| Interest name | 22, line 1.2, weight 800, `primary`; 10 above its text |
| Interest text | 18, line 1.55, `text` |
| Images | 40 below the paragraph; the two galleries as far apart as their own rows |
| Up to 600 wide | long words may break (`overflow-wrap: anywhere`) |

The gap between the galleries is `--gutter-desktop`, or `--gutter-mobile` up to 950 wide. The page's
own styles set it, and `display: block` on the galleries.

Measured in the simulation. References, not limits; no width scrolls sideways:

| Width | Section heights, Portuguese | Section heights, English | Interests |
|---|---|---|---|
| 1280 | 560, 391, 784 | 526, 391, 784 | 4 columns |
| 768 | 583, 468, 617 | 583, 468, 617 | 2 columns |
| 375 | 945, 686, 968 | 945, 686, 934 | 1 column |
| 320 | 1032, 742, 952 | 1032, 714, 952 | 1 column |

### Constraints
Component names and files are otherwise free:
- `AboutMeComponent`, its selector and the folder `about-me/` keep their names. A new component
  declares `ChangeDetectionStrategy.Eager`.
- One set, `src/app/core/content/about-texts.ts`, with `TranslatedText` sides (ADR 0004), added to
  `translations.spec.ts`. The tab title stays in `INTERFACE_TEXTS`. No `innerHTML` for the link.
- **Language.** Three elements have the page's `lang`: the first section, the second, and the block
  with the third one's heading and paragraph. None contains a gallery: the galleries, still in
  English, take `en` from `app.component.html`.
- The portrait is `assets/images/homepage/portrait.webp`, unchanged, with `width="400"` and
  `height="496"`. Unlike on Home it is not `loading="lazy"`, because it is at the top of the page.
- No fade-in, animation or transition in the new parts. No new image, token or dependency; every
  color pair here already has a contrast row.

### Removed
- `about-me-content/` and the texts and styles of `about-me-ai/`. With them go family, ages, dates
  of birth and the list of AI tools.
- `app-inner-banner` and `app-next-page` from this page. Both components stay: the Résumé uses both,
  and Projects and the project pages use the banner.
- `public/assets/images/about-me/about-me-1.png`, `-2.png` and `-3.png`, used nowhere else.
- `src/app/core/utils/calculate-age/`, used nowhere else.
- What only this page still uses: `src/app/core/directives/` (the fade-in and its spec) and, in
  `src/styles.css`, `.highlight` (lines 150-152) and the fade-in block (lines 176-199). See open
  question 4.

## Out of scope
- `about-gallery`: `app-image-gallery`, its two inputs, its images and English alternative texts,
  enlarging, keyboard use, and one image per row between 759 and 767 px. None changes here.
- `steady-pages`: dimensions for the gallery's images, which still push the footer down as they
  load, and reduced motion.
- The other pages' banners, tab titles and next-page blocks. `language-alternates`: `hreflang`.
- Renaming the folder `about-me/` or the image paths. Deploying: `/quest-ship`.

## Acceptance criteria
1. **Content.** `/about` and `/pt/about` show the sections and texts above, exactly and in order,
   when opened directly and after changing language without a reload. The page has one `h1`, two
   `h2` of its own, one `dl` with four `dt` and four `dd`, and the tab titles above. It has no
   banner, next-page block or button, and none of the old story.
2. **Language.** On `/pt/about` the nearest `lang` of every new text and of the portrait is `pt-BR`,
   and that of the galleries is `en`. On `/about` all are `en`.
3. **Link, portrait and motion.** The Instagram link has the address, new tab and `rel` above, and
   is the only link in the page's contents. The portrait loads from the site's own address, as under
   "Constraints", undistorted. Outside the galleries nothing has a fade-in, animation or transition.
4. **Gallery.** The page holds two galleries, `about-me-1` then `about-me-2`, after the Cthulhu
   paragraph: 12 images in today's order. Enlarging and closing work as today.
5. **Built site, checked by an agent.** After `npm run build`, one script opens `/about` and
   `/pt/about` in a browser at 1280, 768, 375 and 320 wide, with pages in parallel, to finish in
   about a minute. It checks that:
   - Sizes, colors, order, spacing and columns match the Look table.
   - Each text has at least 4.5:1, or 3:1 if large.
   - No text is cut or overlaps and the page does not scroll sideways, also with the text of the new
     sections at 200%.
   - Tab goes from the header to the Instagram link and then to the footer's link. Its focus outline
     shows whole.
   - A click enlarges an image over the whole window, and Escape closes it.
   - Nothing in the introduction moves when the portrait arrives.

   The result and some screenshots are reported at the Checkpoint; it is not a permanent test.
6. **Checks and documents.** `npm run typecheck`, `npm run check-code`, `npm run format:check`,
   `npm run build`, `npm run check:pages`, `npm run check:markdown` and `npm run test:ci` exit with
   0. A search of `src/` and `public/` finds nothing listed under "Removed", other than the two
   shared components and tests that check for its absence. These are updated:
   - `docs/architecture.md`: lines 133-136 (About is translated, but for its gallery), and lines 57
     and 127 (the fade-in).
   - `docs/codemap.md`: lines 4, 14 and 26 (the two folders go) and 37 (dependencies).
   - `docs/accessibility.md`: the results of criterion 5.
   - `docs/conformance.md`: note 7 (no directive in `core/`). Notes 6, 27, 28 and 32 keep their
     `about-gallery` part.
   - `docs/feature-backlog.md`: this entry, and `steady-pages`, which loses its fade-in part.
   - `README.md`: lines 11 (this page), 13, 31 and 34 (the fade-in).
   - `guilds/stack/`, edited by the orchestrator, not by Artificer: `build.md`, lines 46, 96 and
     98-101 (examples and the directives folder); `test.md`, lines 59 and 68. `ui.md` stays.

### Existing tests
Baseline: 1277 passing, 0 failing (2026-12-30, on 9a3feb9). These change, in `src/app/`:

- **`features/pages/about-me/about-me.component.spec.ts`**: lines 36-42, the title is read from the
  page's `h1`, not the banner. Lines 44-56 check the three sections. Lines 58-70 now check that
  there is no next-page block. Imports and lines 17-24 follow. Lines 32-34 stay.
- **`about-me-content/about-me-content.component.spec.ts`**: deleted, 5 tests of the old story, its
  ages, fade-in and pictures.
- **`about-me-ai/about-me-ai.component.spec.ts`**: lines 26-40 (old title and paragraphs) and 78-90
  (tool names in bold) go. The two galleries (42-55), the Instagram link (57-63) and its color
  (92-96) stay asserted, in this file or the one that replaces it. The import on line 6 goes.
- **`core/directives/fade-in.directive.spec.ts`**: deleted, 6 tests, with the directive.
- **`core/content/translations.spec.ts`**: lines 4-14 and 18-30 gain the new set. The
  assertion stays.
- **`app.portuguese.spec.ts`**:
  - Lines 61-87: the three translated parts of About are left out of the comparison. The rest must
    still be equal (line 110). The comment on lines 113-114 follows.
  - Lines 164-166: `/pt/about` gets its own branch: exactly those three parts are marked, in order,
    all `pt-BR`. The other pages still have none.
  - Line 207: no buttons on `/pt/about`, so the one test made from that row goes.
- **`app.texts.spec.ts`**: lines 35 and 104, "Renan Girardi - About". Lines 157-175: on `/pt/about`
  the new texts are `pt-BR`, and the rest stays `en`.
- **`app.routes.spec.ts`**: line 138, "Renan Girardi - About".
- **`app.footer.spec.ts`**: lines 121-127, only `/resume` and `/pt/resume` keep a next-page block.
  `/about` and `/pt/about` now have none.

`calculate-age` has no spec, and nothing in `src/testing/` names what is removed.

Read, and expected to pass unchanged: `app.component.spec.ts`, `app.header.spec.ts` (line 79 still
finds one `h1`), `app.contact.spec.ts`, `app.contact-addresses.spec.ts`, `app.config.spec.ts`,
`app.document-language.spec.ts`, `app.language-link.spec.ts`, `app.routes.portuguese.spec.ts`, the
image gallery's component and service specs, the next-page and inner-banner specs, `tokens.spec.ts`
and `look.spec.ts`. If another assertion fails, stop and report; do not edit it.

## Edge cases
- **The portrait fails or is slow**: its frame keeps its size, and the texts stay in place.
- **Narrow screens**: portrait, `h1` and paragraphs are stacked, and interests are in one column.
- **Global styles**: `h1`, `h2`, `p` and `img` have their own sizes in `src/styles.css`, and `rem`
  changes at two widths. The new parts keep the values above; only the gallery's gaps follow `rem`.
- **The enlarged image** is `position: fixed` inside the page. No element around the galleries may
  have a transform, filter or stacking order that confines it.
- **Old address** (`/about-me`), **query string or fragment** (`/about?x=1`, `/pt/about#top`): as
  today. `#contact` still shows the footer, although the page is now shorter.

## Open questions / assumptions

**For the developer at the Checkpoint.** Each is written above as proposed:
1. **The texts**, in both languages. The Quest Brief asks for his approval before they are used. The
   facts to check: AI "since 2022", 2020 as the year he moved for good, and the four interests.
2. **"About me" as the `h1`**, while the menu and the tab title say "About". Set aside: the same
   word in all three.
3. **No next-page block**: nothing on the page leads to the Résumé but the menu. Set aside: keep it.
4. **The fade-in leaves the project.** This page is its last user, and the README presents it as a
   feature. Set aside: keep the unused directive, and leave it to `steady-pages`.
5. **The Instagram link opens a new tab**, as today. `home-projects` chose the same tab for GitHub
   links, because a new tab without notice can confuse. Set aside: the same tab.

**Assumptions**
- No family, ages or dates of birth: decided earlier by the developer. The old texts and pictures
  leave the site at the next deploy, but stay in the repository's history.
- The portrait is the one on Home. No new photo.
- Until `about-gallery`, `/pt/about` has Portuguese texts and English alternative texts.
- One Artificer pass: one page, six criteria, no new route or `/lib` module.
