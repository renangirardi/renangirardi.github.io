# Stack profile — Ship

> This Quest's own profile (`custom`): GitHub Pages. Written by Loremaster
> on 2026-12-29. Read with `guilds/ops-infra.md` and `guilds/monitoring.md`;
> it loosens none of their rules.
> **Missing** marks what is not set up. `(to confirm)` marks what no project
> file confirms or no run has shown to work here.

## CI commands
There is no CI: the repository has no `.github/` folder. **Missing**. By the
step numbers of the Ops/Infra Guild:

| Step | Command here | State |
|---|---|---|
| 1. Branch name | none | **Missing** |
| 2. Commit message | none | **Missing** |
| 3. Install | `npm ci` | fails until `clean-clone-build` |
| 4. Lint | `npm run check-code` | passes |
| 4. Module boundaries | none | **Missing** |
| 4. Markdown size | the `guildhall` line below | not run by Loremaster |
| 5. Format check | none; Prettier is installed | **Missing** |
| 6. Type check | no script; see `build.md`, "Type check" | **Missing** |
| 7. Tests, coverage | `npm run test:coverage`, options in `test.md` | does not start |
| 8. Secret scan | none (`gitleaks`) | **Missing** |
| 9. Dependency audit | `npm audit --audit-level=high` (to confirm) | not in a script |
| 10. Build | `npm run build` | fails |
| 11. Accessibility audit | none; see `ui.md` | **Missing** |

Markdown size: `npx --yes github:renangirardi/guildhall#v0.12.0 check .`

- The build (step 10) is also what checks the types in Angular templates.
- Git hooks (`commit-msg`, `pre-push`): none. **Missing**.
- Proposed order: `clean-clone-build` and `content-in-repository` first.
  Before them, steps 3, 6, 7 and 10 can only fail, and a pre-push hook that
  runs the tests would stop every push.

## Host
GitHub Pages, at the repository's own address, with `/` as base path.

- **Publishing**: two commands, run by hand from a local copy.
  1. `npm run build` writes to `dist/angular-site/browser`.
  2. `npm run deploy` publishes that folder with `angular-cli-ghpages`,
     which goes to the `gh-pages` branch. That Pages serves that branch is
     (to confirm) in the repository settings.
- `npm run deploy` does not build: it publishes whatever is in the folder.
- It changes production at once, so it runs only in `/quest-ship`, after the
  developer's explicit yes.
- `angular-cli-ghpages` is not in `package.json`. `npx` downloads the
  current version at each deploy, so two deploys may use different versions.
- **Production**: the only environment. Merging to `main` publishes nothing.
- **Preview**: GitHub Pages has none for this setup. A pull request is
  reviewed on a local production build: `npx ng serve --configuration
  production`, a configuration that exists in `angular.json`.
- **Addresses**: only files that exist are served with status 200. See
  `docs/architecture.md`, "Extensibility risks", 1.
- **By hand, by the developer**: the Pages settings, branch protection on
  `main`, and an uptime monitor account.

### Guild rules this host does not meet
Accepted by the developer on 2026-12-29
(`docs/adr/0001-angular-on-github-pages.md`):
- Ops/Infra, "Environment strategy": no staged production and no preview
  for each pull request. Step 11 audits a local production build instead.
- Monitoring, "Healthcheck": no code runs on the host, so no `/api/health`.
- Monitoring, "Metrics" and "Logging": no error rate, response time or
  runtime log.

Not accepted as it is, to be fixed as tooling (`docs/conformance.md`,
row 11):
- Ops/Infra, "Deploy platform": a deploy comes from a local folder, so it
  may not match any commit. Direction: publish from CI, started by hand.
  **Missing** today. Until then, deploy only from a clean copy of a commit
  that is on `main`, built just before, and note which commit it was.

## Environment variables
None, in the build or at runtime, and no secrets. `.env.example` does not
exist. **Missing**: the Ops/Infra Guild asks for one in every Quest, even if
it only says that there are no variables.

## Logs, metrics and alerts
- Runtime logs and metrics: none available. Errors in the visitor's browser
  are written only to that browser's console.
- Analytics: out of scope in the Quest Brief. This is the Monitoring Guild's
  own exception, not a deviation.
- Deploy failure: the deploy command fails in the developer's terminal.
- Uptime monitor: none known (to confirm).

## Rollback
Only after the developer confirms (Ops/Infra Guild, "Rollback").
1. Take the last known-good commit of `main` in a separate working copy.
2. `npm ci`, `npm run build`, then `npm run deploy`.
3. Repeat the dependency audit and the secret scan on that commit.
4. Follow with a revert commit on `main`.

Commits before `clean-clone-build` cannot be rebuilt this way. For those,
the previous state of the `gh-pages` branch would have to be published
again; the exact steps are (to confirm).
