# Feature backlog

Candidate features for this Quest, one or two loose sentences each, not full specifications.
Written by Herald at `/quest-adopt`; Herald adds an entry when `/quest-forge <feature>` forges one
not listed here. Full rule: Product/Ideation Guild, "Feature backlog format".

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
  LinkedIn link. `contact-footer` replaced the footer; `site-header` replaced the header.
- **about-story** — `done` (pre-existing). Story with photos; replaced by `about-page`.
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
- **contact-page** — `done` (pre-existing). LinkedIn badge page; replaced by `contact-footer`.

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
  - `src/app/features/components/inner-wip-content/`: its `.ts`, `.html`, `.css` and `.spec.ts`.
  - In `public/assets/images/`: `wip/wip-cthulhu.jpg` (only that component uses it),
    `logo-cthulhu.svg`, `homepage/linkedin_icon.svg`, `homepage/github-copilot-seeklogo.svg`,
    `homepage/midjourney-seeklogo.svg` and `homepage/openai-svgrepo-com.svg`.
  - Not `homepage/coming-soon.png`, `homepage/porfolio-personal-website.png` or
    `homepage/portfolio-sticker-story.png`: the section `home-projects` replaces still names them.
- **direct-links** — `done`. Every address the site has today opens directly with status 200, from
  files the build makes, not with GitHub Pages' 404. Detail: `docs/features/direct-links.md`.
- **new-addresses** — `done`. Pages move to their new addresses and the site's links follow.
  The old ones (`/about-me`, `/cv`, `/portfolio`, `/portfolio/portfolio-item/...`) forward to
  them; `/contact` is handled with `contact-footer`. Split from `direct-links`. Names and detail:
  `docs/features/new-addresses.md`.
- **not-found-page** — `in-progress`. An unknown address, including an unknown project, shows a
  clear page with two ways out instead of an empty or broken one, in both languages. The build
  writes `404.html`. Detail: `docs/features/not-found-page.md`.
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
  motion is respected. Split from `visual-identity`. The About gallery is left out: it has both
  since `about-gallery`. Today: 3 px of sideways scroll on the Résumé at 320 px.
- **ci-checks** — `done`. GitHub runs every check on each pull request and each push to
  `main`, and one final check says whether all passed, so that Renan can block the merge of a
  broken change. Detail: `docs/features/ci-checks.md`.
- **publish-from-github** — `planned`. A button on GitHub publishes the exact version that is on
  `main`. Replaces the local `npm run deploy`. Comes before or with the first publication, after
  `ci-checks`. Settles rows 11 and 17 of `docs/conformance.md`.

### Planned: every page

- **site-header** — `done`. New top bar with links to Projects, Résumé, About and the contact
  footer, plus the language button. Replaced the header and mobile menu, and kept the
  "Contact" behavior. Detail: `docs/features/site-header.md`.
- **contact-footer** — `done`. Footer on every page inviting visitors to message Renan on
  LinkedIn, with the approved tentacles drawing. Replaces the current footer, and removes the
  contact page and its LinkedIn badge. Detail: `docs/features/contact-footer.md`.

### Planned: Home

- **home-opening** — `done`. Name, title, short introduction, Cthulhu illustration and a button to
  the projects, in both languages. Detail: `docs/features/home-opening.md`.
- **home-projects** — `done`. Dell, Guildhall and Storva highlighted, then Pantry Planner and
  Sticker Story, right after the opening, in both languages. Detail:
  `docs/features/home-projects.md`.
- **home-approach** — `done`. Portrait and two short texts: business background, and working
  with AI agents. Replaces the current introduction and AI sections. Detail:
  `docs/features/home-approach.md`.
- **home-experience** — `done`. Short list of jobs, periods and companies, in both languages.
  Replaces the current experience and education summary, and with it the icon name `School`, which
  may not show. Detail: `docs/features/home-experience.md`.

### Planned: Projects

- **projects-page** — `planned`. All six items: five projects, each with a link to its page, and the
  Dell work as text only, with no page, link, image or code, because it is confidential (decided by
  Renan on 2026-12-30). Replaces the current project grid.
- **project-page** — `planned`. Short case format (problem, role, what was done, hardest part,
  result), first used for Pantry Planner, which has a design. Replaces the current details page.
  Also changes Home's Pantry Planner link from "See project" to the design's "Read the case".
  Known defects: with two images, the slider shows both and marks no dot until the first click;
  the browser tab does not show the project's name.
- **project-code-links** — `planned`. Half-built: the data has a links field, but the page shows
  an empty block. Show the code link where the repository is public; none for Dell, Sticker Story
  or the Storva app.
- **guildhall-page** — `planned`. Guildhall in the case format.
- **storva-page** — `planned`. Storva in the case format.
- **sticker-story-page** — `planned`. Sticker Story in the case format.
- **this-site-page** — `planned`. This site as a case; its data still lists "Skill Bar Component".

### Planned: Résumé

- **resume-summary** — `done`. New summary as Senior Fullstack Engineer, in both languages.
  Replaces the objectives, summary and picture. Detail: `docs/features/resume-summary.md`.
- **resume-experience** — `done`. Six jobs with what he did, in both languages, adding the
  senior role at Dell and Decision IT. Detail: `docs/features/resume-experience.md`.
- **resume-skills** — `done`. Technologies in groups replace the skill bars. Loads only the
  icons it uses. Detail: `docs/features/resume-skills.md`.
- **resume-certificates** — `done`. Degrees kept, a few certificates highlighted, the rest
  behind "see all". Replaces the sortable list. Detail: `docs/features/resume-certificates.md`.
- **resume-pdf** — `done`. Résumé download in English and Portuguese, without an e-mail
  address, from Home and Résumé. Detail: `docs/features/resume-pdf.md`.

### Planned: About

- **about-page** — `done`. Short text about Renan and his interests, in both languages.
  Replaces the longer story, and with it the fade-in animation. Detail:
  `docs/features/about-page.md`.
- **about-gallery** — `done`. The 12 Cthulhu images in the new look, with alternative texts
  in both languages and enlarging by keyboard. Detail: `docs/features/about-gallery.md`.
