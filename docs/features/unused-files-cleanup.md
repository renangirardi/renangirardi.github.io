# Unused files cleanup

## Context
The Quest Brief keeps the site's content in this repository, and this step removes what no page
uses before the new site is built. It follows `content-in-repository`. Visitors see no change.

## Scope
Delete, and nothing else:
- **Component**, the whole folder `src/app/features/components/inner-wip-content/`:
  `inner-wip-content.component.ts`, `.html`, `.css` and `.spec.ts`.
- **Images**, in `public/assets/images/`: `wip/wip-cthulhu.jpg`, `logo-cthulhu.svg`,
  `homepage/linkedin_icon.svg`, `homepage/github-copilot-seeklogo.svg`,
  `homepage/midjourney-seeklogo.svg` and `homepage/openai-svgrepo-com.svg`.
- **CSS rule**, the `.wip-image` block in `src/styles.css` (lines 284 to 287 and the blank line
  after it). Only the deleted component has that class.

Update the documents named in criterion 5.

## Out of scope
- `homepage/coming-soon.png`, `homepage/porfolio-personal-website.png` and
  `homepage/portfolio-sticker-story.png`: the switched-off section still names them. `home-projects`
  owns the section and its images.
- The `.png` files with the same names as three deleted `.svg` files: `homepage-ai` shows them.
- Any other unused code or CSS found on the way: report it, do not delete it.
- The new logo and images: `visual-identity`.
- CI and deploying. The live site keeps the files until the next deploy.

## Acceptance criteria
1. **Files gone.** The four component files and six images do not exist, and neither do the folders
   `inner-wip-content/` and `wip/`. The three images kept for `home-projects` still exist.
2. **No reference left.** In `src/` and `public/`, no file contains `inner-wip-content`,
   `InnerWipContent`, `wip-image`, `wip-cthulhu`, `logo-cthulhu`, `linkedin_icon`,
   `github-copilot-seeklogo.svg`, `midjourney-seeklogo.svg` or `openai-svgrepo-com.svg`.
3. **Checks pass.** `npm run typecheck`, `npm run check-code`, `npm run build` and the full test
   suite exit with 0. The suite has 142 tests in 39 spec files: today's 147 in 40, minus the five in
   `inner-wip-content.component.spec.ts`. No other spec, `package.json` or `package-lock.json`
   changes.
4. **Same site.** The page comparison used by `content-in-repository` shows no difference in its 30
   states, between the build of the commit before the deletion and the new build. The orchestrator
   runs it, with the script outside the repository.
5. **Documents.**
   - `docs/architecture.md`: the item on `inner-wip-content` (lines 79 and 80) goes.
   - `docs/conformance.md`: note 34 says this part is done and `home-projects` remains; note 13
     gives the new line count of `src/styles.css`. The file stays within 150 lines.

## Edge cases
- **Same name, other extension.** Three deleted `.svg` files have a `.png` twin in use. A deletion
  by name pattern would break the AI section of Home.
- **Names built in code.** Only the logos in `images/cv/` are built from data, and none is listed.
- **When to stop and report.** A listed file turns out to be used, the page comparison shows a
  difference, or another spec has to change.

## Open questions / assumptions

### Decided by the developer, before this Brief
- One branch, `chore/clean-clone-build`, and one pull request, shared with `clean-clone-build` and
  `content-in-repository`.

### Proposed defaults, confirmed at the Herald Checkpoint (2026-12-30)
- **The CSS rule is deleted too.** It was not in the backlog list. Alternative: leave it for
  `visual-identity`.
- **Links from outside this repository.** The images have public addresses, which stop working at
  the next deploy. Nothing here shows whether another page, such as a GitHub profile, uses them.
  Default: assume none does. Alternative: keep any image Renan knows is used elsewhere.

### Assumptions
- No new test: a test that a deleted file is absent would protect nothing. Criteria 1 and 2 are
  checked once, by a file search.
