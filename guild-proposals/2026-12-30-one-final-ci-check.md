## Proposal: One final CI check for branch protection

**Guild**: Ops/Infra ("What blocks a deploy"; annex `pipeline-cases.md`)
**Context**: The Guild has branch protection require every blocking job. Each renamed, added or
split job then needs a manual change in the repository settings, and GitHub counts a required job
that was skipped as passed.
**Proposed rule**: The workflow ends with one job that always runs and is green only when every
blocking job succeeded. The only skips it accepts are the PR-hygiene jobs, on Dependabot's pull
requests and on pushes to `main`. Branch protection requires that job alone.
**Evidence**: renangirardi.github.io, `/quest-forge ci-checks`, 2026-12-30, at the Brief. Not yet
shown by a run.
**Generalization test**: Yes: any Quest with GitHub Actions and branch protection has skippable
jobs and a developer who sets the required checks by hand.
**Status**: open
