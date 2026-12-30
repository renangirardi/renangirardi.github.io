# Stack profile — Build

> This Quest's own profile (`custom`): Angular on GitHub Pages. Written by
> Loremaster on 2026-12-29 from `package.json`, `angular.json` and the
> config files. Read with `guilds/architecture.md`, `guilds/code-style.md`
> and `guilds/security.md`. It loosens none of their rules.
> **Missing** marks a tool that is not installed. `(to confirm)` marks what
> no project file confirms or no run has shown to work here.

## Read only when needed
No extra files. The other profile files are `test.md`, `ship.md` and
`ui.md`, in this folder.

## Framework
- Angular 22 (`@angular/*` `^22.3.4`), with standalone components and
  `zone.js` `~0.16`.
- Build tools: `@angular/cli` and `@angular/build` 22 (`^22.3.2`), with
  TypeScript `~6.0` (they accept `>=6.0 <6.1`). `npm ci` needs no flags, and
  a clean clone compiles.
- Change detection: Angular 22's defaults, no `zone.js` and OnPush, are not
  used. `app.config.ts` calls `provideZoneChangeDetection`, and every
  component the site uses declares `ChangeDetectionStrategy.Eager`. A new
  component needs it too, unless an entry decides to move the site off them.
- Node: `engines.node` is `^22.22.3 || ^24.15.0 || >=26`, the range Angular
  22 accepts. `.nvmrc` holds 26.15.1, the version seen working.
- TypeScript runs with `strict`, and Angular with `strictTemplates`
  (`tsconfig.json`). Neither is ever turned off.
- Commands: `npm ci` (install), `npm start` (local server),
  `npm run build` (production).

### Type check
- `npm run typecheck` runs `tsc --noEmit` on `tsconfig.app.json` and then
  on `tsconfig.spec.json`. Both pass. The second config runs only once the
  first passes.
- `tsc` does not read Angular templates. Only `npm run build` checks them,
  so a green `tsc` alone does not mean the types are right.

## Folders
| Guild name | Folder here |
|---|---|
| `/lib` (pure logic) | `src/app/core/utils/`; its types: `src/app/core/models/` |
| Data access, page language | `src/app/core/services/` |
| Site content | `src/app/core/content/` |
| `/components` | `src/app/shared/components/`, `src/app/features/components/` |
| `/app` (screens) | `src/app/features/pages/`, `src/app/*.ts` |
| UI behavior | `src/app/core/directives/` |
| `/testing` | `src/testing/`: test entry point, shared test helpers |
| Design tokens, global styles | `src/styles/tokens.ts`, `src/styles.css` |
| Scripts | `scripts/`: Node scripts that the npm scripts call |

Reason for these roles: `docs/adr/0002-roles-inside-core.md`.

- Pure logic imports nothing from `@angular/*`, `shared/` or `features/`.
- A service is an Angular class, so it is not pure logic. It gets data and
  hands it over: any rule or calculation on that data goes to
  `src/app/core/utils/`, where the coverage threshold applies.
- `src/app/core/services/` also holds the page-language service, which says
  the language of the page shown. Its rule is in
  `src/app/core/utils/page-language/`.
- Static files are in `public/`, copied to the root of the build.

## Module boundaries
- Direction: `features/` may import `shared/` and `core/`; `shared/` may
  import `core/`; `core/` imports neither. No circular imports.
- The code follows this today, checked by reading the imports.
- Tool: none. **Missing**. Proposed: `dependency-cruiser` (to confirm),
  which the Code Style Guild's baseline annex already covers, as a
  `lint:deps` script.

## Lint and format
- **ESLint** 10, config in `eslint.config.mts`: the recommended presets of
  `@eslint/js`, `typescript-eslint` and `@eslint/css`. Command:
  `npm run check-code`. It passes.
- The same command runs `scripts/check-loose-styles.mjs`: no color or font
  outside the tokens. What it misses: `docs/adr/0005-design-tokens-and-font.md`.
- Size limits, in the JavaScript and TypeScript files: `max-lines` 300 and
  `max-lines-per-function` 50, blank lines and comments not counted; test
  files are exempt from the second. No file breaks them, so there is no
  violation baseline. CSS and HTML files are not measured.
- It does not check Angular templates. **Missing**. Proposed:
  `angular-eslint` (to confirm), in the version that matches Angular 22.
- **Prettier** 3.10.3: config in `.prettierrc.json` (its defaults, with
  single quotes in `*.ts`), ignored paths in `.prettierignore`. Command:
  `npm run format:check`. It passes, and CI runs it. Line endings are not checked
  (`endOfLine: auto`), because git may check files out with CRLF.
- The enabled ESLint presets have no formatting rules, so
  `eslint-config-prettier` is not needed.
- Generated and ignored by ESLint: `dist/`, `.angular/`, `coverage/` and
  `src/styles/tokens.css`, which `npm run tokens` writes.
- Also generated, and ignored by git: the résumé PDFs in
  `public/assets/resume/`, which `npm run resume-pdf` writes (ADR 0006).

## Naming
Angular's own convention replaces the Guild's file-name rule:
- Files: kebab-case with the kind as suffix — `tag.component.ts`,
  `portfolio.service.ts`, `fade-in.directive.ts`. Tests: `.spec.ts`.
- One folder per component, with its `.ts`, `.html`, `.css` and `.spec.ts`.
- Pure functions: kebab-case file named after the export
  (`calculate-age.ts` exports `calculateAge`).
- Classes: PascalCase with the kind (`TagComponent`).
- Selectors: the `app` prefix of `angular.json` — `app-tag`, `appFadeIn`.

Everything else follows the Code Style Guild.

## Texts in two languages
- A text shown to visitors has one type, `TranslatedText`
  (`src/app/core/utils/translated-text/`): its `en` and `pt-BR` sides, side
  by side. A value goes in it as `{name}`.
- Interface texts (menu, footer, tab titles) are in
  `src/app/core/content/interface-texts.ts`. A component shows one with
  `LanguageService.text`. Content files use the same type.
- A missing side does not compile (`npm run typecheck`, `npm run build`).
  An empty or blank side fails
  `src/app/core/content/translations.spec.ts`, which names the text: add
  each new set of texts to the object it checks.
- An entry that translates part of a page changes the `lang` marking of that
  part only; the rest of the page contents stays `en`
  (`src/app/app.component.html`).
- Portuguese is allowed only as the `pt-BR` side of a text, and in tests of
  it.

## Persistence
No database, no migrations, no backup. Site content is TypeScript files in
`src/app/core/content/`. See `docs/architecture.md`, "Persistence".

## Security defaults
- The whole application reaches the visitor's device: every value in
  `src/` and every file in `public/` is public, whatever its name.
  Ignoring a file in git does not hide it, because the build includes it.
- There are no environment variables and no `environment.ts` files, so no
  variable name is exposed. The project must never need a secret.
- Angular escapes what templates show. `innerHTML` and the
  `bypassSecurityTrust...` functions are not used; keep it so.
- No content is fetched: it is in the repository, and the build checks it
  against its models. Zod, the Guild's default, is not a dependency of this
  project (it is in the lock file only through another package).
- `.gitignore` ignores `.env*` except `.env.example`.
- Dependencies: `npm run audit:deps` (fails on `high` or `critical`), and
  Dependabot in `.github/dependabot.yml`.
- Secret scan: `gitleaks` in CI, over the history (`ship.md`, "CI commands").
  There is no local command.
