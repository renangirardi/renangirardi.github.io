# ADR 0003: One build, with the language taken from the address

## Status
Accepted

Confirmed by the developer at /quest-forge, Artificer Checkpoint, 2026-12-30.

## Context
The Quest Brief asks for every page in English at the main address and in
Portuguese under `/pt`. GitHub Pages only serves files (ADR 0001). The
developer approved this default in the `portuguese-addresses` Feature Brief
on 2026-12-30.

## Decision
One build serves both languages:
- The address alone decides the language: Portuguese when its first part is
  `pt`. The rule is in `src/app/core/utils/page-language/`, and
  `LanguageService` gives it to the application, which builds every link
  with it and writes `<html lang>`.
- The route table writes each page once. The Portuguese routes are made from
  it, and `npm run build` writes their files with `lang="pt-BR"`.
- The build fails when a page exists in one language only.

Set aside: `@angular/localize`, with one build for each language. It brings
its own check for missing translations, but adds a package, translation
files and a second output folder.

## Consequences
- Easier: no new dependency, one output folder, and one test run covers both
  languages.
- The project needs its own format for texts in two languages and its own
  check for missing ones (`bilingual-texts`).
- Both languages are downloaded by every visitor.
- A new link to a page must go through `LanguageService.address`, or it
  leaves the visitor's language. No tool checks this.
