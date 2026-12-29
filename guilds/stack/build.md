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
- Angular 19 (`@angular/*` `^19.0.0`, 19.2.25 in the lock file), with
  standalone components and `zone.js`.
- Build tools: `@angular/cli` and `@angular-devkit/build-angular` 19 (19.2.27
  in the lock file), with TypeScript `~5.8` (they accept `>=5.5 <5.9`).
  `npm ci` needs no flags. A clean clone still does not compile: the Gists
  module is not in the repository.
- Decided at the Loremaster Checkpoint (2026-12-29): that entry moves the
  framework and the build tools together to Angular 22. The TypeScript and
  Node versions it requires are (to confirm) when forging. This section is
  updated when it is done.
- Node: the build tools installed today (19) accept `^18.19.1 || ^20.11.1 || >=22.0.0`.
  Seen working: Node 26.15.1.
  `package.json` pins no version. **Missing**: chosen with Angular 22, in
  `clean-clone-build`.
- TypeScript runs with `strict`, and Angular with `strictTemplates`
  (`tsconfig.json`). Neither is ever turned off.
- Commands: `npm ci` (install), `npm start` (local server, to confirm),
  `npm run build` (production).

### Type check
- `npm run typecheck` runs `tsc --noEmit` on `tsconfig.app.json` and then
  on `tsconfig.spec.json`. With the local Gists module the first passes and
  the second fails on two specs (`docs/conformance.md`, row 2). The second
  config runs only once the first passes.
- `tsc` does not read Angular templates. Only `npm run build` checks them,
  so a green `tsc` alone does not mean the types are right.

## Folders
| Guild name | Folder here |
|---|---|
| `/lib` (pure logic) | `src/app/core/utils/`; its types: `src/app/core/models/` |
| Data access | `src/app/core/services/` |
| `/components` | `src/app/shared/components/`, `src/app/features/components/` |
| `/app` (screens) | `src/app/features/pages/`, `src/app/*.ts` |
| UI behavior | `src/app/core/directives/` |
| `/testing` | does not exist; create it only when suites share helpers |

Reason for these roles: `docs/adr/0002-roles-inside-core.md`.

- Pure logic imports nothing from `@angular/*`, `shared/` or `features/`.
- A service is an Angular class, so it is not pure logic. It gets data and
  hands it over: any rule or calculation on that data goes to
  `src/app/core/utils/`, where the coverage threshold applies.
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
- Size limits, in the JavaScript and TypeScript files: `max-lines` 300 and
  `max-lines-per-function` 50, blank lines and comments not counted; test
  files are exempt from the second. No file breaks them, so there is no
  violation baseline. CSS and HTML files are not measured.
- It does not check Angular templates. **Missing**. Proposed:
  `angular-eslint` (to confirm), in the version that matches Angular 22.
- **Prettier** 3.6.2: config in `.prettierrc.json` (its defaults, with
  single quotes in `*.ts`), ignored paths in `.prettierignore`. Command:
  `npm run format:check`. It fails: the code was not written with it
  (`docs/conformance.md`, row 12). Line endings are not checked
  (`endOfLine: auto`), because git may check files out with CRLF.
- The enabled ESLint presets have no formatting rules, so
  `eslint-config-prettier` is not needed.
- Generated and ignored by ESLint: `dist/`, `.angular/`, `coverage/`.

## Naming
Angular's own convention replaces the Guild's file-name rule:
- Files: kebab-case with the kind as suffix — `skill-bar.component.ts`,
  `portfolio.service.ts`, `fade-in.directive.ts`. Tests: `.spec.ts`.
- One folder per component, with its `.ts`, `.html`, `.css` and `.spec.ts`.
- Pure functions: kebab-case file named after the export
  (`calculate-age.ts` exports `calculateAge`).
- Classes: PascalCase with the kind (`SkillBarComponent`).
- Selectors: the `app` prefix of `angular.json` — `app-tag`, `appFadeIn`.

Everything else follows the Code Style Guild.

## Persistence
No database, no migrations, no backup. Site content is read from GitHub
Gists today and moves into the repository with `content-in-repository`.
See `docs/architecture.md`, "Persistence".

## Security defaults
- The whole application reaches the visitor's device: every value in
  `src/` and every file in `public/` is public, whatever its name.
  Ignoring a file in git does not hide it, because the build includes it.
- There are no environment variables and no `environment.ts` files, so no
  variable name is exposed. The project must never need a secret.
- Angular escapes what templates show. `innerHTML` and the
  `bypassSecurityTrust...` functions are not used; keep it so.
- Content fetched from outside is not validated today. Zod, the Guild's
  default, is not a dependency of this project (it is in the lock file only
  through another package).
- `.gitignore` ignores `.env*` except `.env.example`.
- Dependencies: `npm run audit:deps` (fails on `high` or `critical`), and
  Dependabot in `.github/dependabot.yml`, which leaves new major and minor
  versions of Angular and TypeScript to `clean-clone-build`.
- **Missing**: secret scan.
