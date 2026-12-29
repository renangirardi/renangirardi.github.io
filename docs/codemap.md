# Codemap

> Index of the codebase, not documentation of it: the code is the source
> of truth. Updated 2026-12-29 by Loremaster.
>
> "Depends on" uses the last folder of a module's path; `blocks` is
> `src/app/features/components/`.

## Modules
| Path | Responsibility | Depends on |
|---|---|---|
| `src/app/core/models/` | Types of the site content | — |
| `src/app/core/utils/calculate-age/` | Age in years from a date | — |
| `src/app/core/utils/simple-icons-slugs/` | Technology name to icon id | — |
| `src/app/core/services/` | Fetches the site content | models, gists (not in git, see below) |
| `src/app/core/directives/` | Fade-in when an element is scrolled into view | — |
| `src/app/shared/components/button/` | Button that navigates to a route | — |
| `src/app/shared/components/footer/` | Footer of every page | — |
| `src/app/shared/components/header/` | Header of every page | button |
| `src/app/shared/components/image-gallery/` | Enlargeable image grid | models, services |
| `src/app/shared/components/image-slider/` | Slider for a list of images | — |
| `src/app/shared/components/loading-indicator/` | Loading animation | — |
| `src/app/shared/components/simple-icons/` | Icon of a technology | simple-icons-slugs |
| `src/app/shared/components/skill-bar/` | Bar with a skill percentage | — |
| `src/app/shared/components/tag/` | Technology label | simple-icons |
| `src/app/features/components/` | Blocks used by several pages | button |
| `src/app/features/pages/homepage/` | Home page | models, services, directives, button |
| `src/app/features/pages/about-me/` | About me | directives, calculate-age, image-gallery, blocks |
| `src/app/features/pages/cv/` | CV page | models, services, directives, tag, skill-bar, blocks |
| `src/app/features/pages/portfolio/` | Projects | models, services, tag, image-slider, blocks |
| `src/app/features/pages/contact/` | Contact page | loading-indicator, blocks |
| `src/app/` (root files) | Application shell | header, footer, every page module |
| `src/testing/` | Test entry point, network guard and fakes; only tests use it | models |
| `public/` | Images served as they are | — |

## Entry points
- `src/main.ts` — starts the application
- `src/index.html` — the only HTML document; loads the web fonts
- `src/styles.css` — global styles, color variables, grid
- `src/app/app.routes.ts` — route table:
  - `/` — `src/app/features/pages/homepage/`
  - `/about-me` — `src/app/features/pages/about-me/`
  - `/cv` — `src/app/features/pages/cv/`
  - `/portfolio` — `src/app/features/pages/portfolio/`
  - `/portfolio/portfolio-item/:route` —
    `src/app/features/pages/portfolio/portfolio-item/`
  - `/contact` — `src/app/features/pages/contact/`

## External boundaries
- `src/app/core/services/` — reads the site content from GitHub Gists, in
  the visitor's browser
- `src/app/core/utils/gists/` — addresses of those Gists; ignored by git
  and missing from a clean clone, so the project does not compile
- `src/app/features/pages/contact/` — loads LinkedIn's badge script
- `src/index.html` — loads fonts and icons from Google Fonts
