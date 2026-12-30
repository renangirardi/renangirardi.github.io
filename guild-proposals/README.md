# Guild proposals

Candidate Guild rules found while building this Quest: a decision
that would apply the same way to five unrelated Quests. Rules:
`guilds/ai-agents/proposals-and-gaps.md`, "How the two logs are
stored" and "Logging a `guild-proposals/` entry".

- One file per entry, `YYYY-MM-DD-short-title.md`, at most 80 lines.
- Add its line under "Open entries" in the same step.
- Resolved entries move to `archive/` and leave the index.

Entry format:

    ## Proposal: <title>

    **Guild**: <affected Guild>
    **Context**: <what prompted it>
    **Proposed rule**: <the rule itself>
    **Evidence**: <Quest and date>
    **Generalization test**: <why it applies to other Quests>
    **Status**: open

## Open entries

Format: `- [Title](file.md) — <Guild> — <Quest, date>`

- [Translated UI text](2026-12-30-ui-text-in-other-languages.md) — Code Style — site, 2026-12-30
- [Mock check](2026-12-30-check-simulation-against-brief.md) — Product/Ideation — site, 2026-12-30
- [Real key press](2026-12-30-real-key-press-check.md) — Testing/QA — site, 2026-12-30
- [One final CI check](2026-12-30-one-final-ci-check.md) — Ops/Infra — site, 2026-12-30
- [Gitleaks silent gaps](2026-12-30-gitleaks-silent-gaps.md) — Ops/Infra — site, 2026-12-30
- [Fonts in layout tests](2026-12-30-layout-tests-wait-for-fonts.md) — Testing/QA — site, 2026-12-30
