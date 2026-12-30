## Proposal: Layout tests measure with the loaded font

**Guild**: Testing/QA
**Context**: A test that laid the header out in a frame and read it at once used
the fallback font: the frame had not loaded the site's font yet, and widths that
decide where a line wraps differed from the real ones. The shared `inWidth`
helper reads at once.
**Proposed rule**: A test that asserts on layout waits until the fonts of the
document it measures are loaded, and checks that the one it expects is there.
**Evidence**: site, `site-header`, 2026-12-30.
**Generalization test**: Any web project with its own font and tests of sizes or
wrapping can pass or fail on the wrong font.
**Status**: open
