# Résumé skills

## Context
The Quest Brief wants visitors to understand what Renan does as a Senior Fullstack Engineer, in both
languages. The Résumé still rates his skills in bars with percentages, in English only. This entry
replaces them. It touches `core/content/`, the `cv/` page, the shared icons and the build limits.

## Scope
**Texts**, from "Currículo" in `docs/approved/site-texts.md`. Heading: "Skills" / "Habilidades".
Groups and items in this order; where one text is given, it is the same in both languages:

| Group | Items |
|---|---|
| Front-end | Angular, TypeScript, JavaScript, HTML, CSS, React, Next.js |
| Mobile | React Native, Expo |
| Back-end | Node.js, Express, MongoDB |
| Product and design / Produto e design | the three items below |
| AI in development / IA no desenvolvimento | the two items below |
| Languages / Idiomas (proposed, see "Open questions") | the three items below |

- Product and design: Figma; UX research / Pesquisa de UX; A/B testing with Adobe Target / Testes
  A/B com Adobe Target.
- AI in development: Claude Code; Agent orchestration / Orquestração de agentes.
- Languages: Portuguese (native) / Português (nativo); English (advanced) / Inglês (avançado);
  Spanish (intermediate) / Espanhol (intermediário).

**Look**, from the simulation, in px. Colors are tokens:

| Part | Values |
|---|---|
| Section | `background`, as today; 72 above, 104 below, `max(5vw, 20px)` at the sides |
| Layout | column of at most 1200, centered; 40 between heading and list |
| Heading (`h2`) | `clamp(32px, 4.4vw, 52px)`, line 1.05, weight 800, -0.02em, `textStrong` |
| List of groups | line of 1.5 in `border` above each group and below the last |
| Group | flex, wraps, aligned by baseline; gap 12 (rows) and 64 (columns); 20 above and below |
| Group name (`h3`) | `flex: 1 1 240px`; 18, line 1.4, weight 700, -0.01em, `text` |
| Items (`ul`) | `flex: 999 1 560px`, `min-width: 0`; flex, wraps, gap 8, no bullets |
| Item: box | as the experience's `.tags__item`: padding 5 and 12; 1.5 in `borderStrong`; radius 6 |
| Item: text | 14, weight 500, `text` |
| Up to 600 wide | `overflow-wrap: anywhere` |

No token is added. The items have no icon, like the experience's technologies.

Constraints; the mechanism is otherwise free:
- The section is its own component, `app-cv-skills`, in `cv/cv-skills/`. It follows `app-cv-summary`
  inside the same `default-background` block of `cv.component.html`. `app-cv-summary` keeps only
  the summary. So the `resume-summary` tests of the summary stay valid.
- The section's outer element has the page's language as its `lang`, the only one in the component.
- The texts are a new typed set, `RESUME_SKILLS_TEXTS`, in
  `src/app/core/content/resume-skills-texts.ts`: a heading and a list of groups, each with a name
  and its items. It has no markup and imports nothing from the page, so `resume-pdf` can use it.
- Heading and group names are `TranslatedText` (ADR 0004). An item that is the same in both
  languages may be a plain string, as the experience's technologies are.

**Icons.** `app-simple-icons` stops importing the whole `simple-icons` package. Only the 22 icons
that `simple-icons-slugs.ts` names are imported, by name. Its 25 names keep the same icons.

**Build limits**, in `angular.json`: `initial` goes from 5 MB (warning) and 6 MB (error) to 1 MB and
2 MB. With the whole package back, the build would fail.

**Removed** (uses searched 2026-12-30):
- The "Core Competencies" section of `app-cv-summary`, with its fade-in, percentages and soft
  skills, which have no replacement.
- `cv-summary.component.css`: lines 44-67. Lines 62-67 already match nothing.
- `src/app/shared/components/skill-bar/`, used only there.
- `src/styles.css`: lines 183-190 (`.divider` and its comment), used only there.

## Out of scope
- `resume-pdf`: the download. It will read the set made here.
- `resume-certificates`: degrees and certificates, and their tags. `site-header`: the menu.
- `this-site-page`: the project's data still lists "Skill Bar Component" (`portfolio.ts`, line 24).
- The look and labels of `app-tag`, and Material Symbols, which come from Google.
- The page's banner title and next-page block: they stay in English, as today.
- `steady-pages`: the fade-in elsewhere and the 3 px of sideways scroll at 320 px.
- Deploying: `/quest-ship`.

## Acceptance criteria
1. **Texts.** `/resume` shows the English heading, groups and items and `/pt/resume` the Portuguese
   ones, exactly as above and in that order, when opened directly and after changing language
   without a reload. No percentage bar, "Core Competencies" or soft skill is in the section or the
   summary.
2. **Structure and motion.** The page order is summary, skills, experience. The section has one
   `h2`, then one list with an item for each group: one `h3`, then one `ul` of its items. It has no
   image, icon, link, button or other Tab stop, and no fade-in, animation or transition. This
   replaces what `resume-summary` said about the skills in its criteria 2 and 3.
3. **Language marking.** On `/pt/resume`, the nearest `lang` around every text of the section is
   `pt-BR`; on `/resume` it is `en`.
4. **Icons and size.** Each of the 25 names shows the icon (title and path) that the package has
   under today's id, and any other name shows its label with no icon. So every tag of the
   education and the projects looks as today. `npm run build` prints no size warning with the new
   limits.
5. **Built site, checked by an agent.** After `npm run build`, in a browser, on `/resume` and
   `/pt/resume` at 1280x800, 768x1024, 375x667 and 320x568:
   - Sizes, colors, order and spacing match the Look table.
   - Each text has at least 4.5:1, or 3:1 if large. None is cut or overlaps, also with the text at
     200%, and the section causes no horizontal scroll.
   - The rest of the Résumé looks as before. So do the tags on `/projects` and on both project
     pages, compared with the site before the change at 1280x800.

   The result, the screenshots and the size of the initial files before and after are reported at
   the Checkpoint; it is not a permanent test.
6. **Checks and documents.** `npm run typecheck`, `npm run check-code`, `npm run build` and the full
   suite exit with 0. Everything under "Removed" is gone. Existing tests change only as listed
   below. These are updated:
   - `docs/architecture.md`: lines 40-42 (content), 86-88 (limits and icons), 126-128 (translated
     parts) and 139-140 (content read with no service).
   - `docs/codemap.md`: lines 4 (date), 14 and 28 (icons), 29 (skill bar, goes) and 34 (CV).
   - `docs/accessibility.md`: the results of criterion 5, after line 62.
   - `docs/conformance.md`: notes 28 and 35, the parts of `resume-skills`, now done. The file is at
     its limit of 150 lines.
   - `README.md`: lines 10 (no more Skill Bars) and 33 (icons imported by name).
   - `guilds/stack/build.md`, lines 94 and 99: the tag as the example instead of the skill bar.
   - `guilds/stack/test.md`, lines 54-55: only `calculate-age.ts` is left without a test.

### Existing tests
Baseline: 790 passing, 0 failing (2026-12-30, on d39e103).

- **`cv-summary.component.spec.ts`**:
  - Lines 27-62: the four tests of the skill bars go, with the imports on lines 2 and 5.
  - Lines 82-107, 120 and 182-186: the old skills' texts, selector and test go.
  - Lines 153-162: the component has one section, not two. The rest of the test stays.
  - Lines 188-195: the skills' line (193) goes. The summary's assertions stay.
- **`cv-summary.component.layout.spec.ts`**, lines 107-143: `before`, the space above the old
  skills, goes. Padding, background, column and `between` stay. The new space, 72 px, is asserted
  with the skills.
- **`cv-experience.component.spec.ts`**, lines 13-14 and 124-136: at `/pt/resume`, the skills are
  `pt-BR` too. All other texts outside the experience are still asserted as `en`.
- **`app.portuguese.spec.ts`**, lines 70-84: the comparison also leaves out the skills.
- **`app.portuguese.spec.ts`**, lines 116-117 and 140-145: at `/pt/resume`, exactly three elements
  are marked, all `pt-BR`: summary, skills, experience. Other pages keep their assertion.
- **`app.texts.spec.ts`**, lines 183-196: at `/pt/resume`, the skills are `pt-BR` too. All other
  texts keep their assertion.
- **`translations.spec.ts`**, lines 4-21: the new set is imported and joins the object checked.
- **`tokens.spec.ts`**, lines 68-73: the three "skill bar fill on its track" rows go, because the
  site no longer has that pair. The other rows stay.
- **`skill-bar.component.spec.ts`**: goes with the component.

In these tests, find the skills by component, not by `lang`: otherwise a missing `lang` would pass.
Read, and expected to pass unchanged: `cv.component.spec.ts`, `app.config.spec.ts`, the experience's
layout spec, `simple-icons.component.spec.ts`, `tag.component.spec.ts` and the education item's
spec. If another assertion fails, stop and report; do not edit it.

## Edge cases
- **Names beside items**: from about 960 px wide. Below that, the items go under the group's name.
- **Text at 200%**: items wrap to more lines. Up to 600 px wide, a long word may break instead of
  leaving the screen.
- **Global styles**: `h2` and `h3` have their own values in `src/styles.css`, in `rem`, which
  changes at two widths. The section keeps the values of the table.
- **Same icon, different names**: Git and Gist, React and React Native, Tailwind CSS and NativeWind
  share one icon each. Karma shows Jasmine's.
- **"Express"** has no icon name, only "Express.js". It does not matter: these items have no icons.
- **Query string or fragment** (`/resume?x=1`, `/pt/resume#top`): ignored, as today.

## Open questions / assumptions
- **To approve: the "Languages" group.** It is not in the approved texts. Today's page shows
  Portuguese at 100%, English at 80% and Spanish at 50%; native, advanced and intermediate are a
  reading of those numbers. If the answer is no, that group goes and nothing else changes. If only a
  level is wrong, only that item changes.
- **To approve**: the heading, the English wording and the look, as in the simulation.
- **To approve: soft skills leave** with no replacement, because the approved texts leave them out.
- **To approve: one Brief for both parts.** The icon change could ship alone, so the size rule
  calls for a split. Kept whole, as in the backlog entry: it is small and in one shared component.
- **Build limits**: 1 MB and 2 MB are proposed without a measurement of the new build. Before, the
  main file had 5.60 MB (1.94 MB in transfer), most of it assumed to be icons. If the build passes
  1 MB, stop and report the size; do not raise the limit. Set aside: keeping 5 MB and 6 MB, which
  would only warn if the whole package came back.
- **Icon names that no tag uses today** stay, at a small cost: Jest, Express.js, MongoDB, Mongoose,
  Nest.js, RxJS, WordPress and Figma.
