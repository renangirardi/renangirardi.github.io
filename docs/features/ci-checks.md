# CI checks

## Context
The Quest Brief asks that a clean clone installs, builds and passes its tests (criterion 5). Today
that holds only when someone runs the commands. This feature makes GitHub run them on every change.

## Scope
One workflow, `.github/workflows/ci.yml`, for pull requests and pushes to `main`. All checks block:

| Check | How |
|---|---|
| Branch name, commit messages | our own script; rules in criterion 4 |
| Install | `npm ci`, with the Node version of `.nvmrc` |
| Lint | `npm run check-code` |
| Markdown size | `guildhall check .`, at the `cliVersion` of `.guildhall-lock.json` |
| Format | `npm run format:check` |
| Types | `npm run typecheck` |
| Tests and coverage floor | `npm run test:coverage`, headless; criterion 5 |
| Secrets | `gitleaks` 8.30.1, over the full history of the commit being checked |
| Dependency audit | `npm run audit:deps`; below `high` it shows but does not block |
| Build and page files | `npm run build`, then a new check of its output; criterion 6 |

- Order: names first, build last and only if the others passed (Ops/Infra, "CI/CD pipeline").
- A final check, `CI passed`, sums up the rest. It is the only name branch protection requires.
- `npm run check:ci` runs locally every check of the table except names, install and secrets.
- The 29 files that fail the format check are formatted, in a commit of their own.
- Dependabot also proposes updates of the GitHub actions, monthly, with the `chore` prefix.
- The documents in criterion 7, with the steps Renan follows on GitHub to block the merge.

## Out of scope
- Publishing from GitHub: `publish-from-github`. `npm run deploy` stays as it is.
- Turning on the merge block. Only Renan can, after this is on `main`.
- Module-boundary tool and template accessibility lint: each needs a new package. They stay in
  `docs/conformance.md`, rows 5 and 14, as do the local git hooks, row 21.
- Accessibility audit of the running site (Ops/Infra, step 11): stays **Missing** in `ship.md`.
- The certificates' content and layout: `resume-certificates`. Here its files are only formatted.
- Any change to what the site shows, and any new npm package.

## Acceptance criteria
1. **When it runs, and with what rights.**
   - It runs on every pull request, on each new push to it, and on every push to `main`.
   - A new push cancels the older run of the same pull request. No run on `main` is ever cancelled,
     not even one still waiting while another runs.
   - Permissions are `contents: read` only. It uses no repository secret and no
     `pull_request_target`. The only actions are `actions/checkout` and `actions/setup-node`, each
     pinned by full commit SHA. The `gitleaks` file is checked against a sha256 in the repository.
   - Branch names and commit messages reach scripts as data (environment or git), never through
     `${{ }}` inside a `run` command. Each job has a time limit.
2. **Each check blocks.** In a temporary copy, one deliberate break per check of the table, `npm ci`
   aside, makes its command exit with a code other than 0. The breaks and results are listed at
   the Checkpoint. The secret is a made-up value and is never pushed.
3. **One final check.** `CI passed` always reports a result, and is green only if every other job
   succeeded. A failed, cancelled or skipped job makes it red, with one exception: the names job may
   be skipped on a push to `main` and on a pull request whose author is `dependabot[bot]`.
   Shown on GitHub by this pull request, green, and by a throwaway one, red, with a failing test
   and a bad commit message. The throwaway one is closed without merging and its branch deleted.
4. **Names.** The rules have permanent tests, and a failure prints the name or message refused.
   - Branch: `^(feat|fix|chore|test|docs|refactor)\/[a-z0-9-]+$`, or `claude/` followed by the same
     characters. `feat/ci-checks` and `claude/project-thread-01ab` pass; `ci-checks`,
     `feat/CI_checks` and `claude/` fail.
   - Commit, first line only: one of the same six types, an optional `(scope)`, an optional `!`,
     then `: ` and a text. `feat: add x` and `fix(cv)!: y` pass; `Update README.md`, `feat:` and
     `feature: x` fail.
   - What GitHub's Revert button creates also passes, added by Renan at the Sentinel Checkpoint:
     `revert-<number>-<branch>`, and `Revert "..."` or `Reapply "..."` as the commit message.
   - Every commit the pull request adds to `main` is checked, except merge commits.
5. **Coverage floor.** `npm run test:coverage` fails when line coverage of `src/app/core/utils/`,
   taken as a whole, is below a number committed in `karma.conf.js`. That number is today's coverage
   of that folder, rounded down, and never under 80. Coverage elsewhere never fails the run.
6. **Page files.** After the build, a check compares `dist/angular-site/browser` with the addresses
   from `list-page-addresses`. It fails, naming the file, if `<address>.html` or
   `<address>/index.html` is missing, lacks `<base href="/">`, or has the wrong `<html lang>`:
   `pt-BR` for `/pt` and what is under it, `en` for the rest. `/index.html` must exist, in `en`.
   An empty list of addresses fails. Permanent tests cover the rule for a missing file and for a
   wrong language.
7. **Nothing else changed, and the documents say so.**
   - The formatting commit is exactly what `npx prettier --write .` produces on its parent. The 866
     existing tests pass with no assertion changed. The pages with a formatted template look the
     same before and after, at 375 and 1280 px. `npm run check:ci` exits with 0.
   - `README.md`: there is a CI; the format check passes; `check:ci` is listed.
   - `guilds/stack/`: `ship.md` ("CI commands", and the steps below), `test.md` (floor), `build.md`
     (format, secret scan, and the Prettier version, which is 3.10.3).
   - `docs/architecture.md`, "Publishing": there is a CI, and it does not publish.
   - `docs/conformance.md`: rows 4, 12, 18, 20 and 23 done; 21 only hooks left; 24 waits for Renan;
     11 and 17 name `publish-from-github`; a new row accepts `claude/` branches.
   - `docs/codemap.md`: new scripts and modules.

### Steps for Renan, to copy into `ship.md`
After this is merged and `CI passed` has run once:
1. Repository **Settings**, **Rules**, **Rulesets**, **New branch ruleset**.
2. Name it `main`, set enforcement to **Active**, leave the bypass list empty, and add the default
   branch as target.
3. Turn on **Require a pull request before merging**, with 0 approvals, or he could not merge alone.
4. Turn on **Require status checks to pass**, and add `CI passed`, from GitHub Actions.
5. Keep **Block force pushes** on, and save. A red pull request must now show the merge blocked.
6. **Settings**, **General**, **Pull Requests**: leave only **Allow merge commits** on. Added after
   Warden's review: a squash would put on `main` a message no check has read.

## Edge cases
- **A secret scan finds something.** On 2026-12-30 it found nothing in the 235 commits of `main` it
  read. A real secret: stop and tell Renan, who revokes it. A false alarm: ignore only that
  finding, and write why.
- **Secret in another branch.** It does not turn this pull request red.
- **`main` merged into the branch.** The commits that came from `main` are not checked again.
- **A coverage pattern that matches no file** passes silently in `karma-coverage`; the break in
  criterion 2 must lower coverage in that folder. A file no test loads is not counted.
- **A new vulnerability** can turn an unrelated pull request red. That is intended; it is fixed in
  its own pull request.
- **Pull request from a fork.** Same checks, same read-only rights.
- **Open branches when this merges.** `resume-certificates` merges `main` in, runs Prettier on its
  files, and needs valid commit messages, or its checks are red.

## Open questions / assumptions

### Decided by Renan, before this Brief
- CI is built now, as its own item, in parallel with `resume-certificates`. Publishing is a separate
  item, and he turns on the merge block himself.

### Proposed defaults, confirmed by Renan at the Herald Checkpoint (2026-12-30)
1. **Formatting.** One commit formats the 29 files. If
   `resume-certificates` merges first, `main` is merged in and only what is left is formatted.
   Alternative: the format check stays out of the workflow, and row 12 stays open.
2. **`claude/` branches are accepted**, a deviation from Code Style, "Branch naming": the cloud
   environment forces that name. Alternative: no branch check.
3. **`gitleaks` as a program, not its action**, so no third-party action runs. Dependabot does not
   update it. Alternative: `gitleaks-action`, which updates by itself.
4. **The floor is raised by hand**, in the feature that raises coverage. Ops/Infra, "Regression
   gates", wants each run to rewrite it, which `karma-coverage` does not do; recorded in row 18.
   Alternative: a script of ours that rewrites it.
5. **Size.** Seven criteria pass the Guild's limit of six for one feature. Proposed: keep it whole,
   since most of it is configuration. Alternative: move criteria 5 and 6 to a second item,
   `ci-coverage-and-pages`.

### Assumptions
- The rules of criteria 4 and 6 can sit in `src/app/core/utils/`, like `find-loose-styles`, so the
  one test runner covers them. The workflow file has no permanent test; its runs are the evidence.
