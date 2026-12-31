# Accessibility

Baseline: WCAG AA, as set in the UX/Frontend Guild, "Accessibility baseline
(WCAG AA)" (`guilds/ux-frontend.md`). Tools and known differences in the
code: `guilds/stack/ui.md`.

## Automated audits
No accessibility score yet: no audit tool is installed.

## Contrast
The color pairs are in `src/styles/tokens.ts`. `src/styles/tokens.spec.ts`
computes the WCAG ratio of each pair the site uses, one named test each, laying
see-through layers over white. All pairs reach their minimum (2026-12-30).

Built site, checked by a script and by screenshots, 2026-12-30
(`visual-identity`), at 1280x800 and 375x667:
- Routes: `/`, `/about`, `/resume`, `/projects`, `/projects/pantry-planner`,
  `/projects/this-site`, `/contact`, and the same under `/pt`.
- Result: no visible text below 4.5:1, or 3:1 if large; no new horizontal
  scroll; the focus outline shows whole at every Tab stop.
- States looked at in screenshots: open mobile menu (gone since
  `site-header`), enlarged gallery image, project card hover.
- Not checked: LinkedIn's badge (not loaded there), which is gone since
  `contact-footer`. The certificate order it also left out is gone since
  `resume-certificates`.

Opening of Home, built site, checked by a script, 2026-12-30 (`home-opening`),
on `/` and `/pt` at 1280x800, 375x667, 320x568 and 1920x1080, against the
lightest pixel behind each text, illustration included: the lowest ratios were
5.25:1 for the name, 6.17:1 for the title, 8.67:1 for the paragraph and 11.02:1
for the button label. No horizontal scroll, one Tab stop on the button, and
its focus outline shows whole. Since `resume-pdf` there is a second Tab stop,
the download link.

Projects section of Home, built site, checked by a script and by screenshots,
2026-12-30 (`home-projects`), on `/` and `/pt` at 1280x800, 768x1024, 375x667
and 320x568: the lowest text ratios were 14.72:1 for large text and 9.66:1 for
the rest. No text is cut or overlaps, no horizontal scroll, three Tab stops on
the three links, and each focus outline shows whole.

Approach section of Home, built site, checked by a script and by screenshots,
2026-12-30 (`home-approach`), on `/` and `/pt` at 1280x800, 768x1024, 375x667
and 320x568: 10.66:1 for the headings and 14.72:1 for the paragraphs. No text
is cut or overlaps, also with the text at 200%; no horizontal scroll, no Tab
stop, and nothing moves when the portrait arrives.

Experience section of Home, built site, checked by a script and by screenshots,
2026-12-30 (`home-experience`), on `/` and `/pt` at 1280x800, 768x1024, 375x667
and 320x568: 19.65:1 for the heading, 17.5:1 for the jobs and 9.47:1 for the
rest. No text is cut or overlaps, also with the text at 200%, where the heading
breaks inside the word on phones; no horizontal scroll and no Tab stop.

Experience section of the Résumé, built site, checked by a script and by
screenshots, 2026-12-30 (`resume-experience`), on `/resume` and `/pt/resume`
at 1280x800, 768x1024, 375x667 and 320x568: 16.52:1 for the heading, 14.72:1
for the job titles, texts and technologies, and 7.97:1 for periods and
companies. No text is cut or overlaps, also with the text at 200%; no Tab
stop. The section causes no horizontal scroll. The page has 3 px of it at
320 px, as before this change and also with the section hidden.

Summary of the Résumé, built site, checked by a script and by screenshots,
2026-12-30 (`resume-summary`), on the same addresses and sizes: 19.65:1 for the
heading and 15.2:1 for the paragraph. No text is cut or overlaps, also with the
section's text at 200%; no Tab stop (one since `resume-pdf`, the download
link). The section adds no horizontal scroll.

Skills of the Résumé, built site, checked by a script and by screenshots,
2026-12-30 (`resume-skills`), on the same addresses and sizes: 19.65:1 for the
heading and 17.5:1 for the group names and items. No text is cut or overlaps,
also with the section's text at 200%, where long words break inside on phones;
no Tab stop. The section adds no horizontal scroll: the page keeps its 3 px at
320 px.

Degrees and certificates of the Résumé, built site, checked by a script and by
screenshots, 2026-12-30 (`resume-certificates`), on the same addresses and
sizes, with the list closed and open: 17.5:1 for large text and 9.47:1 for the
rest at the lowest. No text is cut or overlaps, also with the sections' text at
200%. By keyboard, Enter and Space open and close the list, the focus stays on
the button, and each of the 15 Tab stops (27 when open) shows its outline
whole. The sections add no horizontal scroll: the page keeps its 3 px at
320 px.

Résumé download on Home and the Résumé, built site, checked by a script and by
screenshots, 2026-12-30 (`resume-pdf`), on `/`, `/pt`, `/resume` and
`/pt/resume` at 1280x800, 768x1024, 375x667 and 320x568: the link's text is at
least 14.68:1 and its border 3.71:1. Each is one Tab stop, its focus outline
shows whole, and Enter downloads the file. Nothing is cut or overlaps, also
with the text at 200%; the link adds no horizontal scroll (the Résumé keeps its
3 px at 320 px). The PDFs are tagged, with their language and title, headings,
paragraphs, links and the language of each certificate's name; no PDF validator
or screen reader has read them.

Contact footer, built site, checked by a script and by screenshots, 2026-12-30
(`contact-footer`), on `/`, `/about`, `/resume`, `/projects`,
`/projects/pantry-planner` and the same under `/pt`, at 1280x800, 768x1024,
375x667 and 320x568: 20.17:1 for the heading, 11.02:1 for the link's label
(13.25:1 on hover) and 9.72:1 for the line. No text is cut or overlaps, also
with the footer's text at 200%, where the link wraps on phones; the footer adds
no horizontal scroll. The link's focus outline shows whole. "Contact" is one
Tab stop in the header; it moves the focus to the footer, which shows no
outline, and the next Tab reaches the LinkedIn link. The drawing is decoration
(`alt=""`). No request goes to `linkedin.com`. With the root font size doubled,
no page scrolls sideways more than it did before this change.

Header, built site, checked by a script and by screenshots, 2026-12-30
(`site-header`), on `/`, `/about`, `/resume`, `/projects`,
`/projects/pantry-planner` and the same under `/pt`, at 1280x800, 768x1024,
375x667, 360x740 and 320x568: the lowest text ratios are 19.65:1, and 14.97:1
on the language link's hover fill; the underline is 12.67:1 and the language
link's border 5.15:1. Every link is at least 44 px high. No text is cut or
overlaps, also with the bar's text at 200%, and the header adds no horizontal
scroll (the Résumé keeps its 3 px at 320 px). By keyboard, on `/about` and
`/pt/resume`, Tab goes through the logo, the four links and the language link
and then to the page, each focus outline shows whole, and Enter follows the
logo and the page links.

About, built site, checked by a script and by screenshots, 2026-12-30
(`about-page`), on `/about` and `/pt/about` at 1280x800, 768x800, 375x667 and
320x667: the lowest text ratios are 10.66:1 for large text and 12.67:1 for the
rest. No text is cut or overlaps and there is no sideways scroll, also with the
text of the new sections at 200%. Tab goes through the header to the Instagram
link and then to the footer's link, each focus outline shows whole, and Escape
closes an enlarged image. The gallery's images could not be reached by keyboard
until `about-gallery`.

About's gallery, built site, checked by a script and by screenshots, 2026-12-30
(`about-gallery`), on `/about` and `/pt/about` at 1280x800, 768x1024, 375x667,
320x568 and 667x375: Tab goes from the Instagram link through the 12 images to
the footer's link, each focus outline shows whole and the focused image has its
full color. Enter and Space open an image as a modal dialog, with the focus on
the close button; Tab does not reach the page behind, Escape closes it and the
focus returns to that image. The caption is at least 16.51:1, counted over a
white page behind the backdrop. With the section's and the caption's text at
200%, no text is cut, the page does not scroll sideways, and scrolling the
dialog reaches the whole caption. The gallery has no animation or transition. With real
key presses from the close button, at 640x360 and 667x300, and at 667x375 and
320x568 with the caption at 200%, the arrow, Page, End and Home keys scroll the
dialog and the page behind stays still; it also stays still when the dialog has
nothing to scroll, at 1280x800 and 375x667. Checked in Chromium only.

Not-found page, built site, checked by a script and by screenshots, 2026-12-31
(`not-found-page`), on `/nope`, `/pt/nope`, `/projects/nope` and
`/pt/projects/nope` at 1280x800, 768x1024, 375x667, 320x568 and 667x375,
against the lightest pixel behind each text, illustration included: the lowest
text ratio is 8.76:1 and the second link's border 4.12:1. No text is cut or
overlaps and there is no sideways scroll, also with the section's text at 200%.
Tab goes from the language link to the two links and then to the footer's link,
each focus outline shows whole, and Enter follows both links. Nothing moves
when the illustration arrives. Checked in Chromium only.

## Screen-reader and keyboard checks
No screen-reader check yet. Keyboard: the Tab passes above cover the focus
outline and, on About, opening and closing an enlarged image.

## Known problems
Found by reading the code, not by a full review. Decisions are in
`docs/conformance.md`; the list is in `guilds/stack/ui.md`, "Where the
current code differs".

| Problem | Row |
|---|---|
| Controls that a keyboard cannot reach or reaches twice | 27 |
| Images and links with no name | 28 |
| Reduced motion ignored (`steady-pages`) | 29 |
