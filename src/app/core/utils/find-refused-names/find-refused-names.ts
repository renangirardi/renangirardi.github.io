// The rules of branch names and commit messages that CI enforces. No imports:
// the CI job that uses them runs before anything is installed.

const TYPES = 'feat|fix|chore|test|docs|refactor';
// `claude/` is the name the cloud environment gives its branches.
const BRANCH = new RegExp(`^(?:${TYPES}|claude)/[a-z0-9-]+$`);
const SUBJECT = new RegExp(`^(?:${TYPES})(?:\\([^()]+\\))?!?: \\S`);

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
    ...(BRANCH.test(branch) ? [] : [`branch name "${branch}"`]),
    ...subjects
      .filter((subject) => !SUBJECT.test(subject))
      .map((subject) => `commit message "${subject}"`),
  ];
}
