# Codemap

> Index of the codebase, not documentation of it: the code is the source
> of truth. Updated 2026-12-31 by Artificer (`not-found-page`).
>
> "Depends on" uses the last folder of a module's path; `blocks` is
> `src/app/features/components/`. In the `services` row, `utils` is `page-language` and
> `translated-text`.

## Modules
| Path | Responsibility | Depends on |
|---|---|---|
| `src/app/core/models/` | Types of the site content | translated-text |
| `src/app/core/utils/simple-icons-slugs/` | Technology name to icon id | — |
| `src/app/core/utils/page-language/` | Language of an address, in a language, of a part | — |
| `src/app/core/utils/current-page-mark/` | Whether a link is to the page shown | — |
| `src/app/core/utils/translated-text/` | Texts in two languages; blank ones | page-language |
| `src/app/core/utils/list-page-addresses/` | Page files needed; languages missing | page-language |
| `src/app/core/utils/find-loose-styles/` | Colors and fonts written outside the tokens | — |
| `src/app/core/utils/find-refused-names/` | Branch and commit names refused | — |
| `src/app/core/utils/find-page-file-problems/` | Problems in built page files | page-language |
| `src/app/core/utils/build-resume-content/` | PDF text | content, page-language, translated-text |
| `src/app/core/content/` | The site content and interface texts | models, translated-text |
| `src/app/core/services/` | Content, language, contact | content, models, `utils` |
| `src/app/shared/components/button/` | Button that navigates to a route | — |
| `src/app/shared/components/footer/` | Footer of every page: the contact | content, services |
| `src/app/shared/components/header/` | Top bar | services, content, current-page-mark |
| `src/app/shared/components/image-gallery/` | Enlargeable image grid | models, services, content |
| `src/app/shared/components/image-slider/` | Slider for a list of images | — |
| `src/app/shared/components/resume-download/` | PDF link | content, services, translated-text |
| `src/app/shared/components/simple-icons/` | Technology icon, by name | simple-icons-slugs |
| `src/app/shared/components/tag/` | Technology label | simple-icons |
| `src/app/features/components/` | Blocks used by several pages | button, services |
| `src/app/features/pages/homepage/` | Home page | content, services, button, resume-download |
| `src/app/features/pages/about-me/` | About me | content, services, image-gallery |
| `src/app/features/pages/cv/` | CV | content, services, translated-text, resume-download, blocks |
| `src/app/features/pages/portfolio/` | Projects | models, services, tag, image-slider, blocks |
| `src/app/features/pages/not-found/` | Page of an unknown address | content, services |
| `src/app/` (root files) | Shell | header, footer, pages, content, page-language, translated-text |
| `src/testing/` | Test entry point, shared helpers | models, services, cv, `src/app/` |
| `src/styles/` | Design tokens: colors, font, sizes; `tokens.css` is generated | — |
| `scripts/` | Build, checks, PDF | `utils`, `content`, `src/styles/`, `src/` |
| `public/` | Images and fonts (`assets/fonts/`) served as is; `assets/resume/` is generated | — |

## Entry points
- `src/main.ts` — starts the application
- `src/index.html` — the only HTML document; loads the icon font
- `scripts/write-token-css.mjs` — `npm run tokens`, before start, build and test
- `scripts/check-loose-styles.mjs` — part of `npm run check-code`
- `scripts/write-resume-pdf.mjs` — `npm run resume-pdf`, before start, build
  and test; the drawing is in `draw-resume.mjs` and `resume-pdf-*.mjs`
- `scripts/write-page-files.mjs` — second step of `npm run build`
- `scripts/check-page-files.mjs` — `npm run check:pages`, after a build
- `scripts/load-page-addresses.mjs` — the addresses, for the two scripts above
- `scripts/check-markdown-size.mjs` — `npm run check:markdown`
- `scripts/check-names.mjs` — first CI job of a pull request; needs no install
- `.github/workflows/ci.yml` — CI; `npm run check:ci` runs most of it locally
- `src/styles.css` — global styles, links, focus outline, grid
- `src/app/app.routes.ts` — route table:
  - `/` — `src/app/features/pages/homepage/`
  - `/about` — `src/app/features/pages/about-me/`
  - `/resume` — `src/app/features/pages/cv/`
  - `/projects` — `src/app/features/pages/portfolio/`
  - `/projects/:route` —
    `src/app/features/pages/portfolio/portfolio-item/`
  - Portuguese: `/pt`, `/pt/about`, `/pt/resume`, `/pt/projects`
    and `/pt/projects/:route` show the same pages
  - Old addresses, which forward: `/about-me` to `/about`, `/cv` to
    `/resume`, `/portfolio` to `/projects`, and
    `/portfolio/portfolio-item/personal-website` and `.../pantry-planner-mobile`
    to `/projects/this-site` and `/projects/pantry-planner`
  - `/contact` forwards to Home's footer, `/#contact`; contact is the footer
    of every page, not a page
  - `**`, any other address, an unknown project among them —
    `src/app/features/pages/not-found/`

## External boundaries
- `src/index.html` — loads the Material Symbols icon font from Google Fonts;
  text fonts are served by the site
