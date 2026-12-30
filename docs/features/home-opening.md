# Home opening

## Context
The Quest Brief presents Renan as a Senior Fullstack Engineer, in English and Portuguese, with
Cthulhu as the visual identity. This entry replaces the welcome banner with the approved opening:
name, title, short introduction and the giant Cthulhu in the shadow. It is the first page content
in Portuguese.

## Scope
**Texts**, word for word from `docs/approved/site-texts.md` (Título, Abertura, Apoio, Botões):

| Part | English | Portuguese |
|---|---|---|
| Name | Renan Girardi | Renan Girardi |
| Title | Senior Fullstack Engineer | Engenheiro fullstack sênior |
| Paragraph | the English text below | the Portuguese text below |
| Button | See projects | Ver projetos |

> I build web and mobile products end to end, from Angular and React interfaces to Node.js APIs. At
> Dell Technologies since 2020, now as a Senior Software Engineer.

> Crio produtos web e mobile de ponta a ponta, de interfaces em Angular e React a APIs em Node.js.
> Na Dell Technologies desde 2020, hoje como engenheiro de software sênior.

- The name is an `h1`, with the title on its own line below. The Portuguese title gets a capital
  "E" because it stands alone. The paragraph joins Abertura and Apoio with a space.
- The button is the shared `app-button`, `primary` and `medium`. It leads to the projects page in
  the page's language: `/projects` or `/pt/projects`.

**Look**, from the approved design (`docs/approved/design/Main.dc.html`, section `top`), in px:

| Part | Values |
|---|---|
| Name | `clamp(52px, 9.4vw, 128px)`, line 0.95, weight 900, spacing -0.035em, strong text |
| Title | `clamp(22px, 2.4vw, 30px)`, line 1.2, weight 700, accent |
| Paragraph | 19px, line 1.5, at most 46ch, softer text |
| Layout | centered column, at most 1200px, 22px between parts, 8px more above the button |
| Space | above `clamp(400px, 47vw, 600px)`; below 88px; sides `max(5vw, 20px)` |
| Illustration | behind the text, centered, `max(860px, 88vw)` up to 1240px wide, top at -40px |
| Illustration fade | vertical: clear at 3%, full from 22% to 74%, clear again at 100% |

- **Illustration.** `abyss-eyes.svg` from the project's shared files, the design's
  `images/cthulhu-hero.svg`, copied unchanged into this repository. It is decorative (`alt=""`) and
  has its dimensions (640 x 760). What passes the section's edges is cut.
- **No motion.** The opening has no animation, slider or timer.
- **Removed with the old banner**: its code and styles, the `change-image` defect included; the
  rules `.image-slider` and `.circle-background` in `src/styles.css`, which only it used; and, in
  `public/assets/images/homepage/`, five images used nowhere else: `banner-profile-pic.png`,
  `banner-peanuts-large.jpeg`, `banner-cthulhu-large.jpg`, `banner-buba-large.jpeg` and
  `banner-tuquinho-large.jpeg`.

Constraints; the mechanism is otherwise free:
- Texts use `TranslatedText` (ADR 0004), and their set is added to `translations.spec.ts`.
- Colors and font come from the tokens (ADR 0005). The approved pairs already have contrast rows; a
  new pair gets one. `#000` in the fade would fail `check-code`; any opaque token does the same job.
- No new dependency.

## Out of scope
- The "Download résumé" / "Baixar currículo" button: `resume-pdf`, which adds it here with the PDF.
- The projects on Home: `home-projects`. It decides whether the button moves to that section, as in
  the design.
- The other Home sections: `home-approach` and `home-experience`. They stay as they are, in English.
- The top bar and its `h1`: `site-header`. The footer and its `h1`: `contact-footer`.
- Image dimensions and reduced motion in the rest of the site: `steady-pages`.
- Changing `app-button` itself, which other pages use.
- Deploying, which belongs to `/quest-ship`.

## Acceptance criteria
1. **Texts.** `/` shows the English column and `/pt` the Portuguese one, in the table's order, when
   opened directly and after moving between languages without a reload. The opening has one heading,
   an `h1` with the name. "Welcome, I'm glad you're here" and "View my portfolio" are gone.
2. **Button.** The button leads from `/` to `/projects` and from `/pt` to `/pt/projects`, by click
   and with Enter. It is a single Tab stop. There is no résumé button.
3. **Language marking.** On `/pt`, the nearest `lang` around the opening's texts is `pt-BR`; around
   every other Home text it is still `en`. On `/`, all of them are `en`.
4. **Illustration and motion.** The illustration loads from the site's own address, has `alt=""`,
   `width` and `height`, and keeps its proportions. Opening Home starts no `setInterval`, and
   nothing in the opening has a CSS animation or transition. The five old images and the old
   banner's code are no longer in the repository.
5. **Built site, checked by an agent.** After `npm run build`, in a browser, on `/` and `/pt` at
   1280x800, 375x667, 320x568 and 1920x1080:
   - Sizes, colors, order and spacing match the Look table, and screenshots match the design.
   - Each text has at least 4.5:1, or 3:1 if large, against the lightest pixel drawn behind it,
     illustration included.
   - No text is cut or overlaps, the page has no horizontal scroll, and the button's focus outline
     shows whole.
   - The text does not move when the illustration arrives, and the sections below look as before.

   The result and the screenshots are reported at the Checkpoint; it is not a permanent test.
6. **Checks and documents.** `npm run typecheck`, `npm run check-code`, `npm run build` and the full
   test suite exit with 0. Existing tests change only as listed below. These are updated:
   - `docs/architecture.md`: risk 2 no longer lists the banner; risk 3 says that the opening is
     translated and marked, and the other page texts are left.
   - `docs/conformance.md`: notes 6, 28 and 32, for the part of `home-opening`.
   - `docs/codemap.md`, `docs/accessibility.md` and `guilds/stack/ui.md` ("Where the current code
     differs"): the banner's entries.

### Existing tests
Baseline: 637 passing, 0 failing (2026-12-30, on 45a5e72). These assertions change:

- **`homepage-banner.component.spec.ts`**: "View my portfolio" becomes "See projects", still leading
  to `/projects`. The file may be renamed with the component; "should create" stays.
- **`app.portuguese.spec.ts`**, line 147, first page button of `/pt`: "View my portfolio" becomes
  "Ver projetos", still leading to `/pt/projects`. The other buttons, their order and destinations
  stay.
- **`app.portuguese.spec.ts`**, lines 87 and 97, for `/pt` only: today all contents equal the
  English ones and have no other `lang`. Now this holds outside the opening, whose Portuguese texts
  and `pt-BR` are asserted. Line 96, the `en` around the contents, stays. Other pages do not change.
- **`app.texts.spec.ts`**, line 183, for `/pt` only: today every text of the contents is `en`. Now
  those of the opening are `pt-BR` and the rest `en`. Other addresses do not change.
- **`translations.spec.ts`**: the new set joins the object checked. The assertion stays.
- **Setup only**: the `setInterval` stand-ins, there for the old banner, may go from
  `homepage.component.spec.ts`, `app.portuguese.spec.ts`, `homepage-banner.component.spec.ts` and
  `src/testing/mount-app.ts`. A comment that names the banner's timer does not stay.

Everything else stays asserted, including `HomepageComponent` being created, the menu, footer, tab
titles and language links, and the links of the other Home sections. If another assertion fails,
stop and report; do not edit it.

## Edge cases
- **The illustration fails or is slow to load**: texts and button are in place and readable on the
  dark background, with no broken-image icon or text in its place.
- **Narrow screens**: the name may break between "Renan" and "Girardi", never inside a word.
- **Wide screens**: past 1240px the illustration stops growing and shows no hard edge at its sides.
- **Text at 200% zoom**: nothing is cut; the section grows.
- **Global styles**: `p` is left-aligned with line height 2 in `src/styles.css`, and `rem` changes
  size at two widths. The opening keeps the design's values.
- **Query string or fragment** (`/?x=1`, `/pt#top`): ignored, as today.

## Open questions / assumptions

### For the developer, each with a proposed default
- **Space above the name.** Measured on the built site at 1280x800: with the approved spacing the
  name starts at 736px and the button at 1046px, so the first screen cuts the name in half. The
  current top bar is taller (136px) than the design's. Proposed: a smaller Cthulhu, set higher
  (`clamp(600px, 68vw, 870px)` wide, about 235 to 275px above the name), so that the eyes, name,
  title and button all fit the first screen. Alternative: keep the approved spacing. Less space
  alone does not work: the text covers the eyes.
- **The résumé button.** Proposed: leave it out until `resume-pdf`, because there is no PDF.
  Alternative: show it now, leading to the Résumé page, with a label that is not "Download".

### Assumptions
- "See projects" leads to the projects page, not to `#projects` as in the design, because that
  section does not exist on Home yet.
- `app-button` is a `<button>` that navigates, although `guilds/stack/ui.md` asks new code for a
  link. It is kept so that all buttons match. Its padding is 24px, 2px more than in the design.
- Until `site-header` and `contact-footer`, Home has three `h1`, as the inner pages do today.
- Until `home-approach`, the section below still says "Front-end developer", next to the new title.
- The illustration's file carries a content-credentials record, which becomes public with it, as
  with the logo.
- The feature fits one Artificer pass: one section, one image, and no new screen or module.
