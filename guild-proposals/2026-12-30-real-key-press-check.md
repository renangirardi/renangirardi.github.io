## Proposal: Press real keys when a test cannot

**Guild**: Testing/QA
**Context**: A criterion asked that a button work with Enter. A script's key
event does not make the browser click a button, so the unit test can only check
that the button is native, enabled and does not cancel the key.
**Proposed rule**: When a criterion depends on input a test cannot produce, the
permanent test checks what makes it work, says so in a comment, and the agent
checks the real input once in a browser and reports the result.
**Evidence**: site, `home-opening`, 2026-12-30. `about-gallery`, same day:
Warden found that scroll keys moved the page behind a dialog; the checks had set
`scrollTop` directly and passed.
**Generalization test**: Any project with a web UI has keyboard criteria that
synthetic events cannot prove.
**Status**: open
