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

The first three entries share one branch, in this order, and one pull request when all are done.

- **test-suite-repair** — `done`. Match the build tools to Angular 19 and repair the tests,
  so that the whole suite passes without the network before the framework is updated.
- **clean-clone-build** — `planned`. Move the framework and build tools to Angular 22, one major
  version at a time with the suite green at each, so that install, build and tests need no flags.
  The site looks and behaves as today. Decided on 2026-12-29:
  - Keep `zone.js` and the eager change detection strategy.
  - Drop the unused `['$event']` in `portfolio.component.ts` and `image-gallery.component.ts`, and
    add `scrollMargin` to the fake in `fade-in.directive.spec.ts`; the newer versions need both.
  - Remove `@angular/animations`, `forms` and `platform-browser-dynamic`; `karma-coverage` to ~2.2.
    `src/testing/test-main.ts` imports `platform-browser-dynamic`: change it in the same step.
  - As the last step, use `@angular/build` instead of `build-angular`; if it fails, keep the old.
  - Node: `engines` with Angular 22's range (`^22.22.3 || ^24.15.0 || >=26`), `.nvmrc` 26.15.1.
  - Measure `npm audit` again: no finding in shipped packages, none `high` or `critical`.
  - Remove the Dependabot rules that hold Angular and TypeScript back; update the stack documents.
- **content-in-repository** — `planned`. Move experience, education, certificates, projects and
  gallery data from the Gists into the repository; a clean clone cannot build until this is done.
  Then remove `inner-wip-content` and unused images, once their references are visible.
  Tests on the real content, taken out of `test-suite-repair`: a Dell entry that lists Angular,
  unique job titles, a skill and a description in every job, and 12 gallery images with alt text.
  Known defect (read in the code, not tested): in the experience, education and portfolio services,
  a response with an invalid body rejects instead of giving an empty list.
- **direct-links** — `planned`. Half-built: the pages have addresses, but opening an inner one
  directly returns 404 on GitHub Pages. Every inner page should open from its own link, and the old
  addresses, including `/portfolio/portfolio-item/...`, should lead to the new pages.
- **not-found-page** — `planned`. An unknown address, including an unknown project, shows a clear
  page with a way back instead of an empty or broken one.
- **bilingual-site** — `planned`. English at the main address and Portuguese under `/pt`, with the
  mechanism that later entries use to supply their texts in both languages.
- **visual-identity** — `planned`. The approved dark look: colors, type, logo and Cthulhu
  illustration style and buttons (`app-button`), shared by all pages; replaces the current colors
  and logo. Respects reduced motion, shows tall blocks despite the fade-in, and decides how fonts
  are hosted.

### Planned: every page

- **site-header** — `planned`. New top bar with links to Projects, Résumé, About and the contact
  footer, plus the language button. Replaces the current header and mobile menu.
- **contact-footer** — `planned`. Footer on every page inviting visitors to message Renan on
  LinkedIn. Replaces the current footer, and removes the contact page and its LinkedIn badge.

### Planned: Home

- **home-opening** — `planned`. Name, title, short introduction, Cthulhu illustration and a button
  to the projects. Replaces the current welcome banner and its image slider.
- **home-projects** — `planned`. Dell, Guildhall and Storva highlighted, then Pantry Planner and
  Sticker Story. Replaces a half-built section that is switched off and holds sample content.
- **home-approach** — `planned`. Portrait and two short texts: business background, and working
  with AI agents. Replaces the current introduction and AI sections.
- **home-experience** — `planned`. Short list of jobs, periods and companies. Replaces the current
  experience and education summary.

### Planned: Projects

- **projects-page** — `planned`. All six items, the Dell work and five projects, with a link to
  each page. Replaces the current project grid.
- **project-page** — `planned`. Short case format (problem, role, what was done, hardest part,
  result), first used for Pantry Planner, which has a design. Replaces the current details page.
  Known defect: with two images, the slider shows both and marks no dot until the first click.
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
