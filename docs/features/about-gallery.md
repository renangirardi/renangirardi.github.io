# About gallery

## Context
The Quest Brief wants About to show the Cthulhu gallery, in both languages. `about-page` translated
the rest of the page; this entry gives the 12 images the new look, texts in both languages and
enlarging by keyboard. It touches `shared/components/image-gallery/`, `about-me-ai/` and
`core/content/`.

## Scope

### Gallery
One gallery of 12 images, in today's order, replaces the two on the page. It is a `<ul>` of 12
`<li>`. Each holds a `<button type="button" aria-haspopup="dialog">` with the `<img>`, which has the
description below as `alt`, `width="1024"`, `height="1024"` and `loading="lazy"`.

### Enlarging
- A click, Enter or Space on an image opens it in one native `<dialog>`, with `showModal()`.
- The dialog holds the close button and a `<figure>`: the image, and its description as
  `<figcaption>`. The dialog's accessible name is the same description. The enlarged image has
  `alt=""`, because the caption already says it, and the same `width` and `height` as above.
- The close button shows `×` and is named `Close` or `Fechar`. It has the focus on opening.
- It closes with that button, with Escape and with a click outside the `<figure>`. The focus returns
  to the button of the image that was opened.
- Arrow, Page and End keys scroll the dialog when it is taller than the window, never the page
  behind. Pressing the mouse on the figure and releasing it outside does not close the dialog.
  (Both added at the Warden Checkpoint, 2026-12-30, approved by the developer. The close button was
  "fixed", which sent the keys to the page behind.)
- Before the first opening the caption is empty.

### Texts

| # | English |
|---|---|
| 1 | Cthulhu doing his grocery shopping |
| 2 | Cthulhu as Girl with a Pearl Earring |
| 3 | Cthulhu as the Predator |
| 4 | My Neighbor Cthulhu, at the bus stop in the rain |
| 5 | Rocky Balboa vs. Cthulhu |
| 6 | Cthulhu as a plastic toy |
| 7 | Cthulhu vs. Mega Man |
| 8 | Cthulhu as Ryu from Street Fighter |
| 9 | Cthulhu in Planet of the Apes |
| 10 | Cthulhu playing poker |
| 11 | Cthulhu as a Lego set |
| 12 | Cthulhu as Shinji from Neon Genesis Evangelion |

| # | Portuguese |
|---|---|
| 1 | Cthulhu fazendo compras no supermercado |
| 2 | Cthulhu como a Moça com Brinco de Pérola |
| 3 | Cthulhu como o Predador |
| 4 | Meu Amigo Cthulhu, no ponto de ônibus na chuva |
| 5 | Rocky Balboa contra Cthulhu |
| 6 | Cthulhu como boneco de plástico |
| 7 | Cthulhu contra Mega Man |
| 8 | Cthulhu como Ryu, de Street Fighter |
| 9 | Cthulhu em Planeta dos Macacos |
| 10 | Cthulhu jogando pôquer |
| 11 | Cthulhu como caixa de Lego |
| 12 | Cthulhu como Shinji, de Neon Genesis Evangelion |

The English of 2, 4, 7, 11 and 12 differs from today's. In 12, "Neo Genesis" was wrong.

### Look
In px, from the CSS of the simulation on the built site. Colors are tokens.

| Part | Values |
|---|---|
| Columns, equal | 4 over 900 wide; 3 from 601 to 900; 2 up to 600 |
| Gap, both ways | 20; 16; 12, at the same widths |
| Each image's button | full column, square, radius 14, 1 px `borderStrong` border, on `surface` |
| Image | fills the button, `object-fit: cover`, `saturate(0.7) brightness(0.8)` |
| On hover or keyboard focus | no filter, `primary` border |
| Dialog | whole window, no border, `modalBackdrop`; 72 above, 20 at the sides, 24 below; scrolls |
| Figure | centered; as wide as the least of the space, 900 and the window's height less 160 |
| Figure, at least | 200 wide, or the space if less |
| Enlarged image | as wide as the figure, square, radius 14, no filter |
| Caption | 16 below the image; 18, line height 1.5, centered, `text` |
| Close button | 16 from the window's top, also after scrolling, and `max(16px, 2vw)` from the right; 48 round |
| Close button's colors | `controlBackdrop`, 2 px `borderStrong` border; `×` 28, `textStrong` |
| Close button on hover | `×` in `primary` |

The focus outline is the site's. Nothing has a transition or animation, including on opening, so
reduced motion is met.

Measured in the simulation. References, not limits; no width scrolls sideways:

| Width | Each image | Section height, Portuguese | Section height, English |
|---|---|---|---|
| 1280 | 273 | 1269 | 1269 |
| 768 | 220 | 1318 | 1318 |
| 375 | 162 | 1538 | 1504 |
| 320 | 134 | 1430 | 1430 |

### Constraints
- `ImageGalleryComponent`, its selector, its folder and `ImageGalleryService` keep their names. The
  input `galleryImages` and the choice of images by index leave the component, which shows every
  image the service returns (`docs/conformance.md`, note 6).
- `alt` in `ImageGalleryItem` becomes a `TranslatedText` (ADR 0004). `Close`/`Fechar` goes in
  `INTERFACE_TEXTS`. `GALLERY_IMAGES` is added to `translations.spec.ts`.
- **Language.** `app-image-gallery` has the page's `lang`, around the list and the dialog. Changing
  language without a reload updates it and the texts.
- No new token, dependency or image. The caption is a new color pair, `text` on `modalBackdrop`, so
  it gets a contrast row.

## Out of scope
- Previous and next arrows in the enlarged image.
- Smaller image files: the 12 (2.9 MB in all) are still served whole. Lazy loading eases it.
- Renaming the image files or the folder `about-me/`.
- `project-page`: the other pages' `image-slider`.
- `steady-pages`: image dimensions and reduced motion in the rest of the site. The gallery's part is
  done here, so that entry loses it.
- Making the content services synchronous. Deploying: `/quest-ship`.

## Acceptance criteria
1. **Content and language.** `/about` and `/pt/about` show, after the Cthulhu paragraph, one gallery
   with the 12 images in order and the markup and texts above, when opened directly and after
   changing language without a reload. The nearest `lang` of every image, of the caption and of the
   close button is `en` on `/about` and `pt-BR` on `/pt/about`.
2. **Enlarging.** Activating an image's button opens the dialog as a modal over the whole window,
   above the header, with that image, its caption, its accessible name and the focus as above.
   Opening another image next shows only the new one.
3. **Closing.** The close button and a click outside the figure close the dialog; a click on the
   image or caption does not. The focus returns to the button of the image that was opened.
4. **Look.** Columns, gaps, sizes and colors match the Look table at 1280, 768, 375 and 320 wide,
   and at 900, 901, 600 and 601 for the columns. Nothing on the page has a transition or animation,
   with the dialog closed or open.
5. **Built site, checked by an agent.** After `npm run build`, one script opens `/about` and
   `/pt/about` in a browser at 1280x800, 768x1024, 375x667, 320x568 and 667x375, with pages in
   parallel, to finish in about a minute. It checks that:
   - Sizes, colors, order and columns match the Look table, and all 12 images load at 1024x1024.
   - Tab goes from the Instagram link through the 12 images, in order, to the footer's link. Each
     focus outline shows whole, and the focused image has its full color.
   - Enter and Space open an image, Tab does not reach the page behind, real Escape closes it, and
     the focus returns. A click opens it, and a click outside closes it.
   - Image, caption and close button do not overlap when the dialog opens. The caption has at least
     4.5:1.
   - With the section's and the caption's text at 200%, no text is cut, the page does not scroll
     sideways, and scrolling the dialog reaches the whole caption.
   - Nothing moves when the images arrive.

   The result and some screenshots are reported at the Checkpoint; it is not a permanent test.
6. **Checks and documents.** `npm run typecheck`, `npm run check-code`, `npm run format:check`,
   `npm run build`, `npm run check:pages`, `npm run check:markdown` and `npm run test:ci` exit with
   0. A search of `src/` finds no `galleryImages` and no `'about-me-1'` or `'about-me-2'`. These
   are updated:
   - `docs/accessibility.md`: lines 123-124 (images by keyboard) and the results of criterion 5;
     lines 127-128 (what the keyboard checks cover). Rows 27 and 28 of the table stay, for others.
   - `docs/architecture.md`: lines 62-63 (the gallery also follows the page's language), 134-135
     (all of About is translated) and 140 (gallery images hold two languages).
   - `docs/codemap.md`: lines 4, 13 (models now use `translated-text`) and 28 (gains `content`).
   - `docs/conformance.md`: notes 6, 27, 28 and 32, the `about-gallery` part is done.
   - `docs/feature-backlog.md`: this entry, and `steady-pages`, which loses the gallery.
   - `README.md`: line 11 (the images open enlarged, by mouse or keyboard). Lines 10, 12 and 31 stay
     true.
   - `guilds/stack/ui.md`, edited by the orchestrator, not by Artificer: lines 59-63, the gallery
     leaves both lists.

### Existing tests
Baseline: 1281 passing, 0 failing (2026-12-30, on 7ddbbbd). These change, in `src/`:

- **`app/shared/components/image-gallery/image-gallery.component.spec.ts`**:
  - Lines 34-48: selectors follow the new markup, and `render` takes no gallery name.
  - Lines 76-84 stay, with the English side of the invented text.
  - Lines 86-100: the two tests become one, all 12 in order. Lines 102-109 go: there are no names.
  - Lines 111-122 stay asserted: closed at first, then open with the clicked image. "Open" is now a
    modal `<dialog>`.
  - Lines 55-58 and 124-142 go. The browser closes a `<dialog>` only on a real key, which a test
    here cannot send, so criterion 5 checks Escape. Tests of criterion 3 take their place.
  - Lines 145-163: the colors and the 48 px stay asserted, on the button of an open dialog.
- **`app/core/services/image-gallery.service.spec.ts`**: lines 29 and 45 check both languages of
  `alt`; lines 36 and 52 write a text in two languages. The 12 images and the copies stay asserted.
- **`testing/fake-images.ts`**: line 7, `alt` in two languages.
- **`app/features/pages/about-me/about-me-ai/about-me-ai.component.spec.ts`**: lines 25-38, one
  gallery and no input. The link and its color stay asserted.
- **`app/features/pages/about-me/about-me.layout.spec.ts`**: lines 69-76, 80, 94 and 104, the gap
  between the galleries goes. The columns and gap of the one gallery take its place, here or in the
  gallery's own spec. The rest stays.
- **`app/app.about.spec.ts`**:
  - Lines 11-12 and 82-83: one `×`, not two.
  - Lines 95-97: still no banner, next-page block or `app-button`. "No button" now means none
    outside the gallery.
  - Lines 109 and 117-119: the images have the page's language, not `en`, and the 12 are counted.
  - Lines 167-173: the gallery is no longer removed first, so it must not move either.
  - Lines 175-197: one gallery, with the 12 sources in one list, still after the paragraph.
  - Lines 199-218: the same assertions, on the `<dialog>`.
- **`app/app.portuguese.spec.ts`**: lines 74-77 and 91-93, the gallery becomes a fourth translated
  part and is left out of the comparison; the rest must still be equal (line 118). Lines 173-179:
  exactly four parts are marked, in order, all `pt-BR`. The comments on lines 74 and 121-122 follow.
- **`app/app.texts.spec.ts`**: lines 177-180, everything on `/pt/about` is `pt-BR`. The comment on
  lines 157-160 follows.
- **`app/core/content/translations.spec.ts`**: lines 4-15 and 19-32 gain `GALLERY_IMAGES`. The
  assertion stays.
- **`styles/tokens.spec.ts`**: after line 76, a row for `text` on `modalBackdrop`, at least 4.5:1.
  Every current row stays.

Read, and expected to pass unchanged: `app.footer.spec.ts` (it reads only the footer and the
next-page blocks) and `about-me.component.spec.ts`. No other spec names the gallery. If another
assertion fails, stop and report; do not edit it.

## Edge cases
- **An image is slow or fails**: its button keeps its size, and shows the description if it fails.
  The enlarged image keeps its space too, so the caption stays in place.
- **Safari does not focus a button on click**: the focus still returns to the image that was opened,
  so the component does not rely on the browser alone.
- **Low windows** (667x375): the image shrinks to fit, to no less than 200. Below that, or with
  large text, the dialog scrolls and the close button stays in place, over what scrolls.
- **Back button with the dialog open**: the page changes as usual. No dialog stays open over another
  page or in the previous language.
- **Global styles** for `img` and the `rem` steps in `src/styles.css` do not change these values.

## Open questions / assumptions

**For the developer**, each written above as proposed:
1. **The 12 texts**, in both languages. They are now also read on screen, as captions.
2. **Muted images**, in full color on hover or focus. Touch screens have no hover, so there the grid
   stays muted until an image is opened. Set aside: full color always.
3. **The caption** under the enlarged image. Set aside: the image alone, with the description only
   for screen readers.
4. **No arrows**: to see another image, close and open. Set aside: previous and next.

**Assumptions**
- The page behind the dialog does not scroll, by wheel or keys. (Until the fix pass: "may still
  scroll with the wheel, as today".)
- One Artificer pass: one component, six criteria, no new route or `/lib` module.
