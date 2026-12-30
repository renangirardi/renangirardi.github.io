# Home experience

## Context
The Quest Brief presents Renan as a Senior Fullstack Engineer whose title at Dell is Senior Software
Engineer, but Home still lists older jobs and lacks that role. This entry replaces the experience
and education summary with the design's six jobs, in both languages. It is Home's last section.

## Scope
**Texts.** English is the design's. The Portuguese was approved by the developer on 2026-12-30.

| Part | English | Portuguese |
|---|---|---|
| Heading | Experience | Experiência |
| Paragraph | Working with the web since 2010, when I started building sites in WordPress. | Trabalho com web desde 2010, quando comecei a criar sites em WordPress. |

The six jobs, in this order. Companies are the same in both languages. Periods too, but for the
first. They use an en dash with a space on each side.

| Period | Job, English | Job, Portuguese | Company |
|---|---|---|---|
| 2026 – now / 2026 – hoje | Senior Software Engineer | Engenheiro de software sênior | Dell Technologies |
| 2021 – 2026 | Software Engineer | Engenheiro de software | Dell Technologies |
| 2020 – 2021 | Digital Product Design Intern | Estagiário de design de produto digital | Dell Technologies |
| 2016 – 2020 | Co-founder | Cofundador | Da Vinci Odontologia |
| 2013 – 2017 | Consultant | Consultor | CUP Business Consulting |
| 2010 – 2013 | Marketing Analyst | Analista de marketing | Decision IT |

**Look**, from `docs/approved/design/Main.dc.html`, section `experience` (lines 58-63), in px. "A by
B" apart means rows, then columns; "line" is the line height. Colors are tokens. The phone design,
`HomeMobile.dc.html`, is this same page at 390 wide, with no values of its own:

| Part | Values |
|---|---|
| Section | `background`; space 96 above, 104 below, `max(5vw, 20px)` at the sides |
| Layout | column of at most 1200, centered; text and list side by side, wrapping, 32 by 64 apart |
| Text side | from 280 wide, never narrower than the heading, 16 between parts; the list takes nearly all the spare width |
| Heading (`h2`) | `clamp(32px, 4.4vw, 52px)`, line 1.05, weight 800, spacing -0.02em, `textStrong` |
| Paragraph | 17, line 1.55, at most 34ch, `textMuted` |
| List | from 560 wide, narrower if the screen is; no markers; a 1.5 thick `border` line above each job and below the last |
| Each job | 16 above and below; parts on one text baseline, wrapping, 2 by 28 apart |
| Period | 120 wide, never shrinks or grows; 16, `textMuted`, digits of equal width |
| Job | from 260 wide, takes the spare width; 20, weight 700, `text` |
| Company | 220 wide, may shrink; 17, `textMuted` |

The design's heading inherits `#eaf4f1`; `textStrong` is used, as in the projects heading and every
other plain one. No token is added, and every text pair here already has a contrast row.

**Removed**:
- `homepage-cv/`, with `homepage-cv-item/` and their specs, and its use in `homepage.component.*`.
- In `src/styles.css`, the `.hidden` rule: only that section used it.
- With them go the education summary, both buttons to the Résumé, and the icon name `School`, which
  is written nowhere else.

**Stays, because other code uses it**: `.divider` (Résumé summary), `.default-background`, the grid
and fade-in styles, `appFadeIn`, `app-button`, the experience and education services with their
content, the Material Symbols font, and `mount-on-home.ts` (the opening's spec). The old section had
no image of its own.

Constraints; the mechanism is otherwise free:
- One component, `app-homepage-experience`, last on Home, after `app-homepage-approach`. The jobs
  are an `<ol>` with one `<li>` each.
- Its texts are a new `TranslatedText` set in `core/content/` (ADR 0004), added to
  `translations.spec.ts`. It does not read or change `EXPERIENCE`, the Résumé's data.
- One `lang`, on its outer element, and none inside. No new dependency.

## Out of scope
- The Résumé's job list and its data: `resume-experience`. Degrees and certificates:
  `resume-certificates`.
- The menu, where the design's "Résumé" leads to this section: `site-header`.
- The footer below: `contact-footer`. Fade-in elsewhere: `steady-pages`.
- Deploying: `/quest-ship`.

## Acceptance criteria
1. **Texts.** The section is right after the approach and is the last of Home. `/` shows the English
   texts and `/pt` the Portuguese ones, in the order above, when opened directly and after changing
   language without a reload. Its only heading is one `h2`. "Education", "View the whole
   experience", "View all education" and "+15 Certificates in different areas" are gone from Home.
2. **List, with no control.** The jobs are one ordered list of six items, each with its period, job
   and company, in that order. The section has no link, button or other Tab stop.
3. **Language marking.** On `/pt`, the nearest `lang` around every text of the section is `pt-BR`;
   on `/` it is `en`. With this, all of Home is in the page's language.
4. **Motion.** The section has no fade-in, animation or transition.
5. **Built site, checked by an agent.** After `npm run build`, in a browser, on `/` and `/pt` at
   1280x800, 768x1024, 375x667 and 320x568:
   - Sizes, colors, order and spacing match the Look table, and screenshots match the design.
   - Each text has at least 4.5:1, or 3:1 if large. None is cut or overlaps, also with the text at
     200%, and the page has no horizontal scroll.
   - The approach section and the footer look as before, and so does `/resume`.

   The result and the screenshots are reported at the Checkpoint; it is not a permanent test.
6. **Checks and documents.** `npm run typecheck`, `npm run check-code`, `npm run build` and the full
   suite exit with 0. Everything under "Removed" is gone, and a search finds no use of it in `src/`.
   Existing tests change only as listed below. These are updated:
   - `docs/architecture.md`, risk 3 (lines 123-126): all of Home is translated and marked.
   - `docs/conformance.md`, note 13: the new size of `src/styles.css`, 291 lines today.
   - `docs/accessibility.md`: the results of criterion 5 are added.
   - `docs/codemap.md`: its date line, and Home's row (line 32), which loses `models` and
     `directives`.

   `guilds/stack/ui.md` does not mention the old section and does not change.

### Existing tests
Baseline: 703 passing, 0 failing (2026-12-30, on d530443). These change:

- **`homepage-cv.component.spec.ts`** (4 tests) and **`homepage-cv-item.component.spec.ts`** (1
  test): deleted with their components.
- **`homepage-approach.component.spec.ts`**, lines 61-63: the next section is now
  `app-homepage-experience`. Lines 58-60 stay.
- **`homepage-approach.component.spec.ts`**, lines 112 and 122-126: the section below is now in the
  page's language, `pt-BR` on `/pt`, instead of always `en`. This changes criterion 3 of
  `home-approach`. Lines 115-121 stay.
- **`app.portuguese.spec.ts`**, lines 64-76: the contents compared between `/` and `/pt` now leave
  out this section too. The other pages are still compared whole (line 100 stays).
- **`app.portuguese.spec.ts`**, lines 108-120, for `/pt` only: the parts marked with another
  language are now four, this section last, all `pt-BR`. Lines 109 and 121-131 stay.
- **`app.portuguese.spec.ts`**, lines 182-183: both rows go, and with them the two tests made from
  them. The other buttons, their order and destinations stay.
- **`app.texts.spec.ts`**, lines 183-188, for `/pt` only: this section's texts are `pt-BR` too.
- **`translations.spec.ts`**, lines 4-16: the new set is imported and joins the object checked. The
  assertion stays.

Checked, and expected to pass unchanged: `homepage.component.spec.ts`; the specs of the opening and
the projects; `app.config.spec.ts`, which uses `/resume`; the Résumé's and the services' specs;
`look.spec.ts`; and `tokens.spec.ts`. If another assertion fails, stop and report; do not edit it.

## Edge cases
- **Overlapping periods**: 2016 – 2020 and 2013 – 2017 overlap, and are correct. Nothing is merged,
  sorted or computed.
- **Medium screens**: at 768 px the list goes below the text, with each job on one line. From about
  1005 to 1110 px, and from 455 to 728, the company goes below the period, as in the design.
- **Narrow screens**: at 375 and 320 px, period, job and company are stacked. Nothing overflows.
- **Text at 200% zoom**: rows grow; a period or a long job, such as "Estagiário de design de produto
  digital", may take more lines. No text is cut. Up to 600 px wide, the heading may break inside
  the word instead of leaving the screen.
- **Global styles**: `p` and `h2` have their own sizes in `src/styles.css`, and `rem` changes at two
  widths. The section keeps the design's values.
- **Query string or fragment** (`/?x=1`, `/pt#top`): ignored, as today.

## Open questions / assumptions

### Decided by the developer (2026-12-30)
- **The Portuguese texts** above are approved, after a simulation on the built site.
- **Job titles on `/pt` are in Portuguese.** Set aside: English on both.

### Found in the browser check (2026-12-30)
- At 1280 px the heading is wider than the design's 280 (301 in Portuguese), so in the design it
  enters the space before the list, and with the text at 200% it would cover the list. The text side
  now grows to fit it: the list starts up to 21 px further right than in the simulation.

### Assumptions
- Education leaves Home and stays on the Résumé page, as in the design.
- No button to the Résumé here, as in the design. It stays reachable from the menu.
- **Home and Résumé will disagree until `resume-experience`**: the Résumé lists four jobs, has
  "Software Engineer, 2021 - Present", and lacks the senior role and Decision IT.
- The `icon` field of the experience and education data is no longer shown anywhere. It stays, since
  tests and types include it; `resume-experience` and `resume-certificates` decide.
- The widths under "Medium screens" were calculated from the design's values, not measured.
- One Artificer pass: one section, one component, six criteria, no new route or module.
