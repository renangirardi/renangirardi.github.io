## Proposal: Close two silent gaps of a gitleaks history scan

**Guild**: Ops/Infra (annex `pipeline-cases.md`); Security ("Secrets")
**Context**: A CI that runs `gitleaks git` as a program passes in two cases where it should not.
The diff of a merge commit is not read by default, so a secret added while merging is missed. And
when the `git log` behind it fails, it prints an error, reports no leaks and exits with 0.
**Proposed rule**: Scan with `--diff-merges=first-parent` in the log options, limited to the
checked commit, and fail the step when the output has an error line.
Add `--verbose --redact`: without `--verbose` a failure gives no file, commit or fingerprint.
**Evidence**: renangirardi.github.io, `/quest-forge ci-checks`, 2026-12-30, gitleaks 8.30.1. A
made-up token in a merge commit: exit 0 without the option, 1 with it. A bad revision: exit 0.
**Generalization test**: Yes: any project that scans its history in CI can merge and can have a
failing `git` call.
**Status**: open
