## Entry: What the build scripts write has no permanent test

- **Logged by**: Sentinel, `/quest-forge not-found-page`
- **What was observed**: criterion 4 says `404.html` equals `index.html` and
  no other file is added. The only test runner runs in the browser, so no test
  covers `scripts/write-page-files.mjs`; `check:pages` checks that the file is
  there, with its base and language, not that it equals `index.html`. Verified
  once by `cmp` after `npm run build`.
- **Why it wasn't escalated as a Guild proposal**: it follows from this
  Quest's scripts and single browser runner.
- **Suggested next step**: have `check:pages` compare the two files, or leave
  it as a manual check.
- **Status**: logged, not yet reviewed.
