# ADR 0004: Each text written once, with both languages side by side

## Status
Accepted

Confirmed by the developer at /quest-forge, Artificer Checkpoint, 2026-12-30.

## Context
ADR 0003 keeps one build for both languages, so the project needs its own
format for texts in two languages and its own check for missing ones. The
format must serve interface texts and content files.

## Decision
- A text is one object with an `en` and a `pt-BR` side, of the type
  `TranslatedText` (`src/app/core/utils/translated-text/`). A value goes in
  it as `{name}`.
- Interface texts are in `src/app/core/content/interface-texts.ts`.
- The compiler rejects a missing side. A test rejects an empty or blank one
  and names the text.

Set aside: one dictionary for each language, with texts looked up by key.
Each language reads as a whole there, but the two sides of a text sit apart,
a key is one more name to keep, and content files would need a second format.

## Consequences
- Easier: a change to a text shows both languages in one place, and no new
  dependency.
- Harder: handing one language to a translator means reading both.
- The compiler covers every text of the type; the check for blank ones covers
  only the sets added to `src/app/core/content/translations.spec.ts`.
- There are no plural or date rules. An entry that needs them decides them.
