import { findRefusedNames } from './find-refused-names';

const BRANCH = 'feat/ci-checks';
const TYPES = ['feat', 'fix', 'chore', 'test', 'docs', 'refactor'];

const refusedBranch = (branch: string) => findRefusedNames(branch, []);
const refusedMessage = (message: string) => findRefusedNames(BRANCH, [message]);

describe('criterion 4: branch names', () => {
  const accepted = [
    'feat/ci-checks',
    'claude/project-thread-01ab',
    'revert-16-claude/project-thread-01ab',
    'revert-17-revert-16-feat/ci-checks',
    'revert-3-dependabot/npm_and_yarn/globals-17.15.1',
    ...TYPES.map((type) => `${type}/a1-b`),
  ];
  for (const branch of accepted) {
    it(`accepts ${branch}`, () => {
      expect(refusedBranch(branch)).toEqual([]);
    });
  }

  const refused = [
    ['a name with no type', 'ci-checks'],
    ['capitals and an underscore', 'feat/CI_checks'],
    ['claude/ with nothing after it', 'claude/'],
    ['a type with nothing after it', 'feat/'],
    ['an unknown type', 'feature/x'],
    ['an empty name', ''],
    ['a revert with no pull request number', 'revert-feat/x'],
    ['a revert with no branch', 'revert-16-'],
    ['a revert with a command substitution', 'revert-16-$(id)'],
    ['a revert with a trailing newline', 'revert-16-feat/x\n'],
    ['a second level', 'feat/a/b'],
    ['a name Dependabot gives', 'dependabot/npm_and_yarn/rxjs-7.8.2'],
    ['a type inside a longer path', 'user/feat/x'],
    ['a trailing newline', 'feat/x\n'],
    ['a second line', 'feat/x\nfeat/y'],
    ['a command substitution', 'feat/$(id)'],
    ['a command separator', 'feat/x;id'],
    ['backticks', 'feat/`id`'],
    ['a quote', 'feat/x"'],
    ['a space', 'feat/a b'],
  ];
  for (const [what, branch] of refused) {
    it(`refuses ${what}, printing it`, () => {
      expect(refusedBranch(branch)).toEqual([`branch name "${branch}"`]);
    });
  }
});

describe('criterion 4: commit messages', () => {
  const accepted = [
    'feat: add x',
    'fix(cv)!: y',
    'feat!: drop x',
    'Revert "feat: add x"',
    'Revert "Revert "feat: add x""',
    'Reapply "feat: add x"',
    'chore(deps): bump rxjs from 7.8.1 to 7.8.2',
    'chore(deps-dev): bump the angular group with 3 updates',
    ...TYPES.map((type) => `${type}: x`),
  ];
  for (const message of accepted) {
    it(`accepts "${message}"`, () => {
      expect(refusedMessage(message)).toEqual([]);
    });
  }

  const refused = [
    'Update README.md',
    'feat:',
    'feature: x',
    'feat: ',
    'feat:    ',
    'feat:x',
    'Feat: x',
    'feat(): x',
    'feat (cv): x',
    ' feat: x',
    'build(deps): bump x',
    'Revert add x',
    'Revert ""',
    'revert: add x',
    '',
  ];
  for (const message of refused) {
    it(`refuses "${message}", printing it`, () => {
      expect(refusedMessage(message)).toEqual([`commit message "${message}"`]);
    });
  }

  it('does not judge the body', () => {
    const message = 'feat: add x\n\nUpdate README.md\nfeature: y\n';

    expect(refusedMessage(message)).toEqual([]);
  });

  it('does not accept a bad first line for a good line in the body', () => {
    expect(refusedMessage('Update x\n\nfeat: add x')).toEqual([
      'commit message "Update x"',
    ]);
  });

  it('ignores the carriage return that ends the first line', () => {
    expect(refusedMessage('feat: add x\r\n\r\nbody\r\n')).toEqual([]);
  });

  it('prints a refused first line without its carriage return', () => {
    expect(refusedMessage('Update x\r\nbody')).toEqual([
      'commit message "Update x"',
    ]);
  });

  it('accepts an empty list, as when every commit is a merge', () => {
    expect(findRefusedNames(BRANCH, [])).toEqual([]);
  });

  it('prints the branch and each refused message, leaving out the good one', () => {
    expect(findRefusedNames('wip', ['one', 'fix: two', 'three'])).toEqual([
      'branch name "wip"',
      'commit message "one"',
      'commit message "three"',
    ]);
  });
});
