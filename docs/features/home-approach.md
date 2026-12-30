# Home approach

## Context
The Quest Brief presents Renan as a Senior Fullstack Engineer, but Home still introduces him as a
front-end developer. This entry replaces the introduction and the AI section with the approved
portrait and two short texts, in both languages.

## Scope
**Texts.** English is the design's. The Portuguese paragraphs are those of
`docs/approved/site-texts.md`, rows "Como trabalho" and "IA", word for word.

| Part | English | Portuguese |
|---|---|---|
| First heading | Business first, then code | Primeiro o negócio, depois o código |
| Second heading | AI agents, with me in charge | Agentes de IA, comigo no comando |
| Portrait's alternative text | Portrait of Renan Girardi | Retrato de Renan Girardi |

First paragraph:
> I studied business, ran two companies and trained in product design before becoming a software
> engineer. That helps me connect code to what users and the business need.

> Estudei administração, tive duas empresas e passei por design de produto antes de ser engenheiro
> de software. Isso me ajuda a ligar o código ao que o usuário e o negócio precisam.

Second paragraph:
> I build with AI agents as part of my daily work. I plan the work, review the code and answer for
> the result.

> Desenvolvo com agentes de IA no dia a dia. Eu planejo o trabalho, reviso o código e respondo pelo
> resultado.

**Look**, from `docs/approved/design/Main.dc.html`, section `about` (lines 51-57), in px. "A by B"
apart means rows, then columns; "line" is the line height. Colors are tokens:

| Part | Values |
|---|---|
| Section | `surface` background; space 88 above and below, `max(5vw, 20px)` at the sides |
| Layout | column of at most 1200, centered; portrait and two texts side by side, aligned at the top, wrapping, 40 by 56 apart |
| Portrait frame | 200 by 236, never shrinks or grows, radius 14, `border` background |
| Portrait | 200 wide, starts 8 below the frame's top, cut at the frame's bottom |
| Each text | from 320 wide, narrower if the screen is; 16 between heading and paragraph |
| Headings (`h2`) | `clamp(26px, 2.5vw, 32px)`, line 1.08, weight 800, spacing -0.015em, `primary` |
| Paragraphs | 18, line 1.55, at most 60ch, `text` |

The design's frame color, `#103c42`, has no token. `border` (`#14363b`) is the nearest and stands
for it, as decoration only: no text is drawn on it. No token is added, and every text pair here
already has a contrast row.

**Image.** `public/assets/images/homepage/portrait.webp`, copied unchanged from
`/tmp/portrait.webp`: 400x496, twice the shown size, transparent, about 25 kB. It was made at
quality 88 from the project's shared file `proposta-visual/assets/portrait-abyss.png` (700x868,
420 kB), the green version that the approved proposal shows.

**Removed**:
- `homepage-about/` and `homepage-ai/`, with their specs, and their use in `homepage.component.*`.
- In `public/assets/images/homepage/`, four images used nowhere else: `home-1.png`,
  `openai-svgrepo-com.png`, `midjourney-seeklogo.png` and `github-copilot-seeklogo.png`.
- With them go the "Learn more about me" button and the "Front-end developer", "new father" and
  "AI enthusiast" texts. The About page stays reachable from the menu.

Constraints; the mechanism is otherwise free:
- One component, `app-homepage-approach`, after `app-homepage-projects` and before
  `app-homepage-cv`. Its texts are a `TranslatedText` set in `core/content/` (ADR 0004), added to
  `translations.spec.ts`. One `lang`, on its outer element, and none inside.
- `.secondary-background` and `.tertiary-background` stay in `src/styles.css`: other pages use them.
- No new dependency.

## Out of scope
- The section below, with experience and education: `home-experience`.
- The About page and its longer story: `about-page`. The menu: `site-header`.
- Fade-in and image dimensions elsewhere: `steady-pages`.
- Deploying: `/quest-ship`.

## Acceptance criteria
1. **Texts.** The section is right after the projects and right before the experience. `/` shows
   the English texts and `/pt` the Portuguese ones, in the order above, when opened directly and
   after changing language without a reload. Its only headings are two `h2`. The old sections'
   texts are gone.
2. **No control.** The section has no link, button or other Tab stop.
3. **Language marking.** On `/pt`, the nearest `lang` around the section's texts and portrait is
   `pt-BR`; on `/` it is `en`. The section below stays `en` on both.
4. **Portrait and motion.** The portrait loads from the site's own address, with the alternative
   text of the page's language, `width="400"`, `height="496"` and `loading="lazy"`, and is not
   distorted. The section has no fade-in, animation or transition.
5. **Built site, checked by an agent.** After `npm run build`, in a browser, on `/` and `/pt` at
   1280x800, 768x1024, 375x667 and 320x568:
   - Sizes, colors, order and spacing match the Look table, and screenshots match the design.
   - Each text has at least 4.5:1, or 3:1 if large. None is cut or overlaps, and the page has no
     horizontal scroll.
   - Nothing moves when the portrait arrives, and the sections above and below look as before.

   The result and the screenshots are reported at the Checkpoint; it is not a permanent test.
6. **Checks and documents.** `npm run typecheck`, `npm run check-code`, `npm run build` and the full
   suite exit with 0. Everything under "Removed" is gone, and a search finds no use of it in `src/`.
   `portrait.webp` has no EXIF or XMP data. Existing tests change only as listed below. These are
   updated:
   - `docs/architecture.md`, risk 3: the approach section is translated and marked too.
   - `docs/conformance.md`, note 28: "Rest of Home" goes; its image with no `alt` was the old one.
   - `docs/accessibility.md`: the results of criterion 5 are added.
   - `docs/codemap.md`: its date line, and any dependency that changes.
   - `guilds/stack/ui.md`, line 64: `homepage-about` goes from the images with no `alt`.

### Existing tests
Baseline: 679 passing, 0 failing (2026-12-30, on 73bf7f8). These change:

- **`homepage-about.component.spec.ts`** (2 tests) and **`homepage-ai.component.spec.ts`** (1
  test): deleted with their components.
- **`app.portuguese.spec.ts`**, lines 64-74: the contents compared between `/` and `/pt` now leave
  out this section too. The rest must still be equal (line 98 stays).
- **`app.portuguese.spec.ts`**, lines 106-116, for `/pt` only: the parts marked with another
  language are now the opening, the projects and this section, in that order, all `pt-BR`. Lines
  117-127 stay.
- **`app.portuguese.spec.ts`**, line 178: the "Learn more about me" row goes, and with it the one
  test made from it. The other buttons, their order and destinations stay.
- **`app.texts.spec.ts`**, lines 183-191, for `/pt` only: this section's texts are `pt-BR` too.
- **`translations.spec.ts`**, lines 4-14: the new set is imported and joins the object checked. The
  assertion stays.

Checked, and expected to pass unchanged: `homepage.component.spec.ts`; the specs of the opening, the
projects and the experience section; `look.spec.ts`; `tokens.spec.ts`; and `src/testing/`, where
`mount-on-home.ts` is still used by other specs. If another assertion fails, stop and report; do
not edit it.

## Edge cases
- **The portrait fails or is slow**: its frame keeps its size, and the texts stay in place.
- **Medium screens**: at 768 px the second text goes below the portrait and the first text.
- **Narrow screens**: portrait, first text and second text are stacked. At 320 px nothing overflows.
- **Text at 200% zoom**: the section grows; no text is cut. Only the portrait is cropped, by design.
- **Global styles**: `p`, `h2` and `img` have their own sizes in `src/styles.css`, and `rem` changes
  at two widths. The section keeps the design's values.
- **Query string or fragment** (`/?x=1`, `/pt#top`): ignored, as today.

## Open questions / assumptions

### Decided by the developer (2026-12-30)
- **The Portuguese headings and alternative text**, new and approved: "Primeiro o negócio, depois o
  código", "Agentes de IA, comigo no comando" and "Retrato de Renan Girardi".
- **No link to About in this section**, as in the design. Set aside: keeping the button.

### Assumptions
- The design's copy in this repository names the image `portrait.png`, an earlier color version. The
  green one is used because the approved proposal shows it.
- The portrait becomes public with this entry, as the developer allowed.
- A simulation on the built site gave a section 412 px high at 1280 wide and 859 px at 375, with no
  horizontal scroll. These are references for criterion 5, not limits.
- One Artificer pass: one section, one component, six criteria, no new route or module.
