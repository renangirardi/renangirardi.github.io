// The rules of branch names and commit messages that CI enforces. No imports:
// the CI job that uses them runs before anything is installed.

const TYPES = 'feat|fix|chore|test|docs|refactor';
// `claude/` is the name the cloud environment gives its branches.
const BRANCH = new RegExp(`^(?:${TYPES}|claude)/[a-z0-9-]+$`);
const SUBJECT = new RegExp(`^(?:${TYPES})(?:\\([^()]+\\))?!?: \\S`);
// What the Revert button of a pull request on GitHub creates. The rest of the
// branch name is the name of the branch that was merged.
const REVERT_BRANCH = /^revert-\d+-[\w./-]+$/;
const REVERT_SUBJECT = /^(?:Revert|Reapply) "[^\s"]/;

const isBranch = (name: string) =>
  BRANCH.test(name) || REVERT_BRANCH.test(name);
const isSubject = (line: string) =>
  SUBJECT.test(line) || REVERT_SUBJECT.test(line);

/**
 * One line for each branch name or commit message refused. Only the first line
 * of a message is read.
 */
export function findRefusedNames(
  branch: string,
  messages: readonly string[],
): string[] {
  const subjects = messages.map((message) => message.split(/\r?\n/)[0]);
  return [
    ...(isBranch(branch) ? [] : [`branch name "${branch}"`]),
    ...subjects
      .filter((subject) => !isSubject(subject))
      .map((subject) => `commit message "${subject}"`),
  ];
}
