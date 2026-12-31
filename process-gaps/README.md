# Process gaps

Real findings an agent concluded were not its scope to act on, or
to propose as a Guild rule, right now. Rules:
`guilds/ai-agents/proposals-and-gaps.md`, "How the two logs are
stored" and "Logging a `process-gaps/` entry". No severity tag yet.

- One file per entry, `YYYY-MM-DD-short-title.md`, at most 80 lines.
- Add its line under "Open entries" in the same step.
- Resolved entries move to `archive/` and leave the index.

Entry format:

    ## Entry: <short title>

    - **Logged by**: <agent, step>
    - **What was observed**: <the finding>
    - **Why it wasn't escalated as a Guild proposal**: <reasoning>
    - **Suggested next step**: <fix now, maintenance Quest, etc.>
    - **Status**: logged, not yet reviewed.

## Open entries

Format: `- [Title](file.md) — <affected area> — <Quest, date>`

- [Build scripts untested](2026-12-31-build-scripts-have-no-tests.md) — testing — site, 2026-12-31
