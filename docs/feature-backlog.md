# Feature backlog

Candidate features for this Quest, in loose one-to-two-sentence
form — not full specifications. Written by Herald in Adopt mode
during `/quest-adopt`, and added to by Herald in Feature Brief
Mode whenever `/quest-forge <feature>` forges a feature that
wasn't already listed here. See the Product/Ideation Guild,
"Feature backlog format," for the full rule this file follows.

Each entry: one to two sentences, tagged with a status.

- **Status values**: `planned` (not yet forged) | `in-progress`
  (a `/quest-forge` invocation is under way) | `done`
  (implemented, tested, and reviewed).
- **`(pre-existing)`**: found in the code at adoption, with no Feature Brief. Here `done` means
  the capability exists, not that it was tested or reviewed in this flow.

Approved texts: `docs/approved/site-texts.md`. Approved design: `docs/approved/design/`.
The order below is a suggestion; Renan chooses what to forge next.

## Entries

### Existing

- **home-page** — `done` (pre-existing). Welcome, short introduction, AI section, and a summary of
  experience and education.
- **site-navigation** — `done` (pre-existing). Header with a mobile menu, and a footer with a
  LinkedIn link.
- **about-story** — `done` (pre-existing). Personal story and interests, with photos.
- **cthulhu-gallery** — `done` (pre-existing). AI-made Cthulhu images that open enlarged, with a
  link to the Instagram account.
- **cv-summary** — `done` (pre-existing). Objectives, professional summary, and skill bars with
  percentages.
- **cv-experience** — `done` (pre-existing). List of jobs with description and skills.
- **cv-education** — `done` (pre-existing). Degrees, and certificates sortable by year, name or
  institution.
- **project-list** — `done` (pre-existing). Grid of projects with summary and technologies.
- **project-details** — `done` (pre-existing). One page per project with description, image slider,
  features and technologies.
- **contact-page** — `done` (pre-existing). Page with the LinkedIn profile badge.

### Planned: groundwork

The first four entries share one branch, in this order, and one pull request when all are done.

- **test-suite-repair** — `done`. Match the build tools to Angular 19 and repair the tests,
  so that the whole suite passes without the network before the framework is updated.
- **clean-clone-build** — `done`. Move the framework and build tools to Angular 22, one major
  version at a time with the suite green at each, so that install, build and tests need no flags.
  The site looks and behaves as today. Decisions of 2026-12-29 and detail:
  `docs/features/clean-clone-build.md`.
- **content-in-repository** — `done`. Move experience, education, certificates, projects and
  gallery data from the Gists into the repository, unchanged, and test the real content, so that
  a clean clone builds. Detail: `docs/features/content-in-repository.md`.
- **unused-files-cleanup** — `done`. Delete what nothing uses; the site looks the same. Split
  from `content-in-repository`, and done right after it. Detail:
  `docs/features/unused-files-cleanup.md`.
  - `src/app/features/components/inner-wip-content/`: `inner-wip-content.component.ts`, `.html`,
    `.css` and `.spec.ts`.
  - In `public/assets/images/`: `wip/wip-cthulhu.jpg` (only that component uses it),
    `logo-cthulhu.svg`, `homepage/linkedin_icon.svg`, `homepage/github-copilot-seeklogo.svg`,
    `homepage/midjourney-seeklogo.svg` and `homepage/openai-svgrepo-com.svg`.
  - Not `homepage/coming-soon.png`, `homepage/porfolio-personal-website.png` or
    `homepage/portfolio-sticker-story.png`: the section `home-projects` replaces still names them.
- **direct-links** — `done`. Every address the site has today opens directly with status 200,
  from files the build makes, instead of the 404 that GitHub Pages returns now. Detail:
  `docs/features/direct-links.md`.
- **new-addresses** — `done`. Pages move to their new addresses and the site's links follow.
  The old ones (`/about-me`, `/cv`, `/portfolio`, `/portfolio/portfolio-item/...`) forward to
  them; `/contact` is handled with `contact-footer`. Split from `direct-links`. Names and detail:
  `docs/features/new-addresses.md`.
- **not-found-page** — `planned`. An unknown address, including an unknown project, shows a clear
  page with a way back instead of an empty or broken one. A `**` route makes the build fail until
  `list-page-addresses` skips it.
- **portuguese-addresses** — `done`. Every page also opens under `/pt`, in the same words,
  with links that stay in the language; the texts there are still English. First of three slices of
  the former `bilingual-site`. Detail: `docs/features/portuguese-addresses.md`.
- **bilingual-texts** — `done`. The format later entries use to supply texts in both
  languages, with a check for missing ones. First used for menu, footer and tab titles, plus a
  minimal language link that keeps the page. Comes before any entry that brings new texts. Detail:
  `docs/features/bilingual-texts.md`.
- **language-alternates** — `planned`. Each page tells search engines about its version in the other
  language (`hreflang`). Comes after the page entries, when the Portuguese texts exist.
- **visual-identity** — `done`. The approved dark look on every current page: colors, font,
  buttons (`app-button`), focus outline, contrast, logo and favicon. Detail:
  `docs/features/visual-identity.md`.
- **steady-pages** — `planned`. Images get dimensions, so pages do not shift as they load; reduced
  motion is respected; tall blocks always show despite the fade-in, which needs 30% of a block on
  screen. Split from `visual-identity`. Too tall today: Résumé certificates at
  375x667, 2618 px (limit 2223).

### Planned: every page

- **site-header** — `planned`. New top bar with links to Projects, Résumé, About and the contact
  footer, plus the language button. Replaces the current header and mobile menu.
- **contact-footer** — `planned`. Footer on every page inviting visitors to message Renan on
  LinkedIn, with the approved tentacles drawing. Replaces the current footer, and removes the
  contact page and its LinkedIn badge.

### Planned: Home

- **home-opening** — `in-progress`. Name, title, short introduction, Cthulhu illustration and a
  button to the projects. Replaces the current welcome banner and its image slider. Detail:
  `docs/features/home-opening.md`. Known defect: the banner's CSS has a `change-image` animation
  that nothing uses and that names images at paths that do not exist.
- **home-projects** — `planned`. Dell, Guildhall and Storva highlighted, then Pantry Planner and
  Sticker Story. Replaces a half-built section that is switched off and holds sample content.
  Known defect: `homepage.component.html` has a value, `quaternary-background`, with no attribute.
- **home-approach** — `planned`. Portrait and two short texts: business background, and working
  with AI agents. Replaces the current introduction and AI sections.
- **home-experience** — `planned`. Short list of jobs, periods and companies. Replaces the current
  experience and education summary.
  Possible defect (not checked with the font): the icon name `School`, with a capital, may not show.

### Planned: Projects

- **projects-page** — `planned`. All six items, the Dell work and five projects, with a link to
  each page. Replaces the current project grid.
- **project-page** — `planned`. Short case format (problem, role, what was done, hardest part,
  result), first used for Pantry Planner, which has a design. Replaces the current details page.
  Known defects: with two images, the slider shows both and marks no dot until the first click;
  the browser tab does not show the project's name.
- **project-code-links** — `planned`. Half-built: the data has a links field, but the page shows
  an empty block. Show the code link where the repository is public; none for Dell, Sticker Story
  or the Storva app.
- **dell-page** — `planned`. Dell work in the case format, with no internal screens or data.
- **guildhall-page** — `planned`. Guildhall in the case format.
- **storva-page** — `planned`. Storva in the case format.
- **sticker-story-page** — `planned`. Sticker Story in the case format.
- **this-site-page** — `planned`. This site in the case format.

### Planned: Résumé

- **resume-summary** — `planned`. New professional summary as Senior Fullstack Engineer. Replaces
  the current objectives and summary texts.
- **resume-experience** — `planned`. Updated job list, adding the current senior role at Dell and
  the Decision IT job, which the current site lacks.
- **resume-skills** — `planned`. Technologies in groups, without percentages; replaces the skill
  bars. Loads only the icons it uses.
- **resume-certificates** — `planned`. Degrees kept, a few certificates highlighted and the rest
  behind "see all". Replaces the current sortable list.
- **resume-pdf** — `planned`. Résumé download in English and Portuguese, without an e-mail
  address, from Home and Résumé.

### Planned: About

- **about-page** — `planned`. Short text about Renan and his interests. Replaces the current,
  longer story.
- **about-gallery** — `planned`. The Cthulhu gallery and Instagram link, kept and adapted to the
  new look.
