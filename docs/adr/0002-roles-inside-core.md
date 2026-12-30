# ADR 0002: Pure logic is a sub-folder of `core/`

## Status
Accepted

Confirmed by the developer at /quest-adopt, Loremaster Checkpoint, 2026-12-29.

## Context
The Architecture Guild asks for a pure-logic folder, apart from the UI and
with no UI-framework imports. Here `src/app/core/` holds small functions,
content types, Angular services and a visual directive together. Moving
files into separate top-level folders would match the Guild more directly,
but would change many imports without changing what the site does.

## Decision
Keep `src/app/core/` as it is, and give each sub-folder one role:
- `utils/` is the pure logic (the Guilds' `/lib`), with its types in
  `models/`. It imports nothing from Angular or from the UI.
- `content/` is the site's content: fixed data, typed by `models/`, with no
  logic. `services/` reads it. Added by `content-in-repository`,
  2026-12-30.
- `services/` is data access. A rule or calculation on the data goes to
  `utils/`. It also holds the page-language service, whose rule is in
  `utils/page-language/`. Added by `portuguese-addresses`, 2026-12-30.
- `directives/` was UI. Removed by `about-page`, 2026-12-30.

## Consequences
- Easier: no file moves, and the current layout stays.
- The 80% coverage threshold applies to `utils/` only, so logic left in a
  service would escape it. Reviews check for that.
- The module-boundary tool, when added, needs one rule for each sub-folder,
  not one for `core/`.
