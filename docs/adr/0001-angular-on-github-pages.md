# ADR 0001: Angular on GitHub Pages, with the host's limits

## Status
Accepted

Confirmed by the developer at /quest-adopt, Loremaster Checkpoint, 2026-12-29.

## Context
The site existed before AetherForge, built with Angular and published on
GitHub Pages. The Quest Brief keeps both, at the same address. This is not
the Architecture Guild's default stack for a `web-app`, and the Brief
records a constraint, not a technical reason.

GitHub Pages serves static files and runs no code of ours. Four Guild rules
assume a host that does more: Ops/Infra, "Environment strategy", and
Monitoring, "Logging", "Metrics" and "Healthcheck".

Today the site is published by a command on the developer's machine, from
whatever is in the build folder. A deploy may therefore match no commit,
which Ops/Infra, "Deploy platform", requires.

## Decision
- Keep Angular and GitHub Pages. The profile in `guilds/stack/` describes
  how this stack meets the Guilds.
- Accept that the host has no preview for each pull request, no staged
  production, no health route, and no runtime logs or metrics.
- Direction for publishing: from CI, started by hand, so that each deploy
  matches a commit. It is not built yet; it is a "tooling" row in
  `docs/conformance.md`. Until then the local command stays.

## Consequences
- Easier: no rewrite, no change of address, no server to operate.
- Harder: a pull request is reviewed on a local production build, and the
  accessibility audit runs against one too.
- Harder: a problem in production is not reported by the host. It is found
  by opening the site.
- Harder: redirects, and addresses that open directly, must be solved with
  static files.
- Ruled out while this holds: any feature that needs code on a server.
- Merging to `main` still publishes nothing. Starting a deploy stays a
  decision of the developer, also when CI does the work.
