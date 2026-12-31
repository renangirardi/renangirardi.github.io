# Stack profile — Ship

> This Quest's own profile (`custom`): GitHub Pages. Written by Loremaster
> on 2026-12-29. Read with `guilds/ops-infra.md` and `guilds/monitoring.md`;
> it loosens none of their rules.
> **Missing** marks what is not set up. `(to confirm)` marks what no project
> file confirms or no run has shown to work here.

## CI commands
`.github/workflows/ci.yml` runs on every pull request and every push to `main`.
It checks and never publishes. By the step numbers of the Ops/Infra Guild:

| Step | Command here | State |
|---|---|---|
| 1. Branch name | `node scripts/check-names.mjs` | blocks, pull requests |
| 2. Commit message | the same script | blocks, pull requests |
| 3. Install | `npm ci` | blocks |
| 4. Lint, size limits | `npm run check-code` | blocks |
| 4. Module boundaries | none | **Missing** |
| 4. Markdown size | `npm run check:markdown` | blocks |
| 5. Format check | `npm run format:check` | blocks |
| 6. Type check | `npm run typecheck` | blocks |
| 7. Tests, coverage floor | `npm run test:ci` (see `test.md`) | blocks |
| 8. Secret scan | `gitleaks`, downloaded by the workflow | blocks |
| 9. Dependency audit | `npm run audit:deps` | blocks `high` and above |
| 10. Build, page files | `npm run build`, `npm run check:pages` | blocks |
| 11. Accessibility audit | none; see `ui.md` | **Missing** |

- `npm run check:ci` runs steps 4 to 7, 9 and 10 locally. It needs Chrome, and
  reaches GitHub and the npm registry.
- `check:markdown` runs `guildhall check .` at the `cliVersion` of
  `.guildhall-lock.json`.
- Node: the version of `.nvmrc`. The build (step 10) also checks the types in
  Angular templates.
- Names (rules in `src/app/core/utils/find-refused-names/`): a `claude/` branch
  is accepted (`docs/conformance.md`, row 39), and so are the names GitHub's
  Revert button creates. Merge commits are not checked, and Dependabot's
  pull requests and pushes to `main` skip the job.
- The final job, `CI passed`, is the only check to require in GitHub.
- Secret scan: the history of the checked commit. `gitleaks` 8.30.1 and its
  sha256 are in the workflow, and Dependabot does not update them. A false
  alarm is ignored one finding at a time, with the reason: its fingerprint, in
  the log of the failed run, goes in `.gitleaksignore`.
- A last commit with `[skip ci]` in its message starts no run, and neither does
  a pull request in conflict with `main`: `CI passed` does not report, and a
  required check then keeps the merge blocked.
- Actions are pinned by commit SHA; Dependabot proposes updates monthly.
- Git hooks (`commit-msg`, `pre-push`): none. **Missing**.

### Block the merge (by hand, by Renan)
On since 2026-12-30: a ruleset named `main` blocks the merge of a pull request
until `CI passed` is green. To set it up again:
1. Repository **Settings**, **Rules**, **Rulesets**, **New branch ruleset**.
2. Name it `main`, set enforcement to **Active**, leave the bypass list empty,
   and add the default branch as target.
3. Turn on **Require a pull request before merging**, with 0 approvals, or he
   could not merge alone.
4. Turn on **Require status checks to pass**, and add `CI passed`, from GitHub
   Actions.
5. Keep **Block force pushes** on, and save. A red pull request must then show
   the merge blocked.
6. **Settings**, **General**, **Pull Requests**: leave only **Allow merge
   commits** on. A squash would put on `main` a message no check has read.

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
- **Addresses**: only files that exist are served with status 200.
  `npm run build` makes them (`scripts/write-page-files.mjs`) for each path in
  `src/app/app.routes.ts` other than `/` and `**`, project pages included, and
  for each old address, which the application forwards to its new one:
  `<address>.html` and `<address>/index.html`, copies of `index.html`. The
  Portuguese addresses, under `/pt`, get files too; their only difference from
  `index.html` is the language (`<html lang="pt-BR">`). The build fails if a
  page lacks one of the two languages. It also writes `404.html`,
  identical to `index.html`: any other address answers 404 with it and shows
  the not-found page.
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
None, in the build or at runtime, and no secrets. `.env.example` says so.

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

Commits before `content-in-repository` cannot be rebuilt this way: they need
a file that is not in the repository. For those, the previous state of the
`gh-pages` branch would have to be published again; the exact steps are (to
confirm). That version reads its content from the Gists, so they must still
exist: do not delete them before the new version is live and accepted.
