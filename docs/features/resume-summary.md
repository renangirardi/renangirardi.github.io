# Résumé summary

## Context
The Quest Brief wants visitors to understand what Renan does as a Senior Fullstack Engineer, in both
languages. The Résumé still opens with a "Frontend Developer" text, in English only. This entry
replaces it. It touches `core/content/`, the `cv/` page and one image.

## Scope
**Texts.** The paragraphs are word for word from "Currículo" in `docs/approved/site-texts.md`. A
line break below is one space. Heading: "Summary" / "Resumo".
- EN: Senior fullstack engineer working with Angular, React and Node.js. I have worked with the web
  since 2010, when I started building sites in WordPress as a marketing analyst, and have been at
  Dell Technologies since 2020.
- PT: Engenheiro fullstack sênior, trabalho com Angular, React e Node.js. Trabalho com web desde
  2010, quando comecei a criar sites em WordPress como analista de marketing, e estou na Dell
  Technologies desde 2020.

**Look**, from the simulation, in px. Colors are tokens:

| Part | Values |
|---|---|
| Section | `background`, as today; 96 above, 0 below, `max(5vw, 20px)` at the sides |
| Layout | column of at most 1200, centered; 24 between heading and paragraph |
| Heading (`h2`) | left; `clamp(32px, 4.4vw, 52px)`, line 1.05, weight 800, -0.02em, `textStrong` |
| Paragraph (`p`) | `clamp(18px, 1.8vw, 21px)`, line 1.6, at most 62ch, `textSoft` |
| Paragraph wrapping | `text-wrap: pretty`, where the browser supports it |
| Up to 600 wide | `overflow-wrap: anywhere`, as in the experience section |

No token is added. Both color pairs already have a contrast row (`tokens.spec.ts`, line 64).

**Removed**, all in `app-cv-summary` (uses searched 2026-12-30):
- The centered "Summary" heading, "Career Objectives", "Professional Summary" and their texts.
- The Cthulhu picture beside them: `public/assets/images/cv/cv_cthulhu.png` (1.36 MB), used only
  there.
- In `cv-summary.component.css`: lines 1-34 and 55-61, which nothing else uses.

**Stays**: the "Core Competencies" block with its skill bars, headings, English texts, fade-in and
CSS. `appFadeIn`, `.highlight` and the grid classes in `src/styles.css` also stay.

Constraints; the mechanism is otherwise free:
- `app-cv-summary` has two sibling sections: the new one, then the old one with only the skills.
  The space between them is the old section's own top padding.
- The new section's outer element has the page's language as its `lang`, as `app-cv-experience`
  does. There is no other `lang` in the component.
- The texts are a new typed set, `RESUME_SUMMARY_TEXTS`, in
  `src/app/core/content/resume-summary-texts.ts`: a heading and a paragraph, each a
  `TranslatedText` (ADR 0004). It has no markup and imports nothing from the page, so `resume-pdf`
  can use it. The component reads it directly with `LanguageService.text`.

## Out of scope
- `resume-skills`: the skill bars, their language, and their left edge, which does not line up with
  the new column. Both sections stay in one component until then.
- `resume-pdf`: the download. It will read the set made here.
- `resume-certificates`: degrees and certificates. `site-header`: the menu.
- The page's banner title and next-page block: they stay in English, as today.
- `steady-pages`: fade-in and the 3 px of sideways scroll at 320 px. Deploying: `/quest-ship`.

## Acceptance criteria
1. **Texts.** `/resume` shows the English heading and paragraph and `/pt/resume` the Portuguese
   ones, exactly as above, when opened directly and after changing language without a reload. None
   of the removed texts is on the page.
2. **Structure and motion.** The new section is first in `app-cv-summary` and has one `h2`, then one
   `p`: no other heading or text, no image, and no link, button or other Tab stop. It has no
   fade-in, animation or transition. The skills follow it, with the same texts, bars and fade-in as
   today, and then the experience.
3. **Language marking.** On `/pt/resume`, the nearest `lang` around both texts is `pt-BR`, and
   around the skills `en`. On `/resume` all are `en`.
4. **Built site, checked by an agent.** After `npm run build`, in a browser, on `/resume` and
   `/pt/resume` at 1280x800, 768x1024, 375x667 and 320x568:
   - Sizes, colors, order and spacing match the Look table.
   - Each text has at least 4.5:1, or 3:1 if large. None is cut or overlaps, also with the text at
     200%, and the section causes no horizontal scroll.
   - The skills and the rest of the Résumé look as before.

   The result and the screenshots are reported at the Checkpoint; it is not a permanent test.
5. **Checks and documents.** `npm run typecheck`, `npm run check-code`, `npm run build` and the full
   suite exit with 0. Everything under "Removed" is gone, and nothing in `src/` names the picture.
   Existing tests change only as listed below. These are updated:
   - `docs/architecture.md`: lines 40-41 (content list), 125-127 (translated parts), and 136-137
     (content read with no service).
   - `docs/codemap.md`: its date line (4). The CV row already has the right dependencies.
   - `docs/accessibility.md`: the results of criterion 4, after line 57.

   `README.md`, `docs/conformance.md` and `guilds/stack/` do not change: none mentions what leaves.

### Existing tests
Baseline: 761 passing, 0 failing (2026-12-30, on f3e1d5b).

- **`cv-summary.component.spec.ts`**, lines 24-39: the two tests of the old title and of "Career
  Objectives" and "Professional Summary" go, replaced by tests of criteria 1 to 3. The tests of the
  skills (lines 41-64) stay as they are.
- **`cv-experience.component.spec.ts`**, lines 122-134: at `/pt/resume`, the new summary section is
  `pt-BR` too. All other texts outside the experience are still asserted as `en`.
- **`app.portuguese.spec.ts`**, lines 73-81: the comparison also leaves out the new section, but not
  the whole `app-cv-summary`, so the skills are still compared.
- **`app.portuguese.spec.ts`**, lines 113-114 and 137-140: at `/pt/resume`, exactly two elements are
  marked, the new section and then the experience's, both `pt-BR`. Other pages keep their assertion.
- **`app.texts.spec.ts`**, lines 183-194: at `/pt/resume`, the texts of the new section are `pt-BR`
  too. The skills and all other texts keep their assertion.
- **`translations.spec.ts`**, lines 4-20: the new set is imported and joins the object checked.

In these tests, find the new section by its position, not by its `lang`: otherwise a missing `lang`
would pass. Read, and expected to pass unchanged: `cv.component.spec.ts`, `app.config.spec.ts`, the
experience's layout spec and `tokens.spec.ts`. If another assertion fails, stop and report; do not
edit it.

## Edge cases
- **Space before the skills**: it follows the old container: 90 px, 50.4 px up to 950 px wide, and
  36 px up to 768 px.
- **Text at 200%**: the paragraph grows downwards. Up to 600 px wide, a long word may break instead
  of leaving the screen.
- **Global styles**: `h2` and `p` have their own size and line height in `src/styles.css`, in `rem`,
  which changes at two widths. The section keeps the values of the table.
- **Query string or fragment** (`/resume?x=1`, `/pt/resume#top`): ignored, as today.

## Open questions / assumptions
- **Approved** by the developer on 2026-12-29: both paragraphs.
- **To confirm with this Brief**: the heading "Summary" / "Resumo", which is new, and the look. He
  was shown the simulation, which had no horizontal overflow at 1280 and 375.
- **The picture leaves with no replacement**: he wants the new look less comical. It was already
  hidden up to 950 px wide.
- **Accepted until `resume-skills`**: the skills' left edge, and English skills under "Resumo" on
  `/pt/resume`.
- **Old CSS left alone**: lines 63-66 of `cv-summary.component.css` already match nothing. They
  belong to the skills, so `resume-skills` removes them.
- One Artificer pass: one section, one component, five criteria, no new route.
