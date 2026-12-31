import { findPageFileProblems } from './find-page-file-problems';

const page = (language: string, base = '<base href="/">') =>
  `<!doctype html>\n<html lang="${language}"><head>${base}</head></html>`;

const ADDRESSES = ['/projects/x', '/pt', '/pt/projects/x', '/ptolemy'];
const BUILD: Record<string, string> = {
  'index.html': page('en'),
  '404.html': page('en'),
  'projects/x.html': page('en'),
  'projects/x/index.html': page('en'),
  'pt.html': page('pt-BR'),
  'pt/index.html': page('pt-BR'),
  'pt/projects/x.html': page('pt-BR'),
  'pt/projects/x/index.html': page('pt-BR'),
  'ptolemy.html': page('en'),
  'ptolemy/index.html': page('en'),
};

/** The problems of the good build, with some files replaced or removed. */
function problemsWith(changed: Record<string, string | undefined>) {
  const files: Record<string, string | undefined> = { ...BUILD, ...changed };
  return findPageFileProblems(ADDRESSES, (file) => files[file]);
}

describe('criterion 6: page files of a build', () => {
  it('accepts a build with every file, base and language right', () => {
    expect(problemsWith({})).toEqual([]);
  });

  for (const file of Object.keys(BUILD)) {
    it(`names ${file} when it is missing`, () => {
      expect(problemsWith({ [file]: undefined })).toEqual([`${file}: missing`]);
    });
  }

  const wrongLanguages = [
    ['index.html', 'pt-BR', 'en'],
    ['404.html', 'pt-BR', 'en'],
    ['projects/x.html', 'pt-BR', 'en'],
    ['pt.html', 'en', 'pt-BR'],
    ['pt/projects/x/index.html', 'en', 'pt-BR'],
    ['ptolemy.html', 'pt-BR', 'en'],
    ['pt/index.html', 'pt', 'pt-BR'],
  ];
  for (const [file, found, expected] of wrongLanguages) {
    it(`names ${file} in "${found}" where "${expected}" is due`, () => {
      expect(problemsWith({ [file]: page(found) })).toEqual([
        `${file}: <html lang> is "${found}", expected "${expected}"`,
      ]);
    });
  }

  it('names a file whose <html> has no language', () => {
    const noLanguage = '<html><head><base href="/"></head></html>';

    expect(problemsWith({ 'pt.html': noLanguage })).toEqual([
      'pt.html: <html lang> is "", expected "pt-BR"',
    ]);
  });

  const wrongBases = [
    ['no base', ''],
    ['a base under a folder', '<base href="/site/">'],
    ['a relative base', '<base href="./">'],
  ];
  for (const [what, base] of wrongBases) {
    it(`names a file with ${what}`, () => {
      expect(problemsWith({ 'pt.html': page('pt-BR', base) })).toEqual([
        'pt.html: no <base href="/">',
      ]);
    });
  }

  it('names 404.html with the wrong base', () => {
    expect(
      problemsWith({ '404.html': page('en', '<base href="/site/">') }),
    ).toEqual(['404.html: no <base href="/">']);
  });

  it('accepts a self-closed base and other attributes before the language', () => {
    const written =
      '<html class="a" lang="en"><head><base href="/" /></head></html>';

    expect(problemsWith({ 'index.html': written })).toEqual([]);
  });

  it('reports both problems of an empty file', () => {
    expect(problemsWith({ 'index.html': '' })).toEqual([
      'index.html: no <base href="/">',
      'index.html: <html lang> is "", expected "en"',
    ]);
  });

  it('reports every file of a build with no output', () => {
    expect(findPageFileProblems(ADDRESSES, () => undefined)).toEqual(
      Object.keys(BUILD).map((file) => `${file}: missing`),
    );
  });

  it('fails on an empty list of addresses, even with a good index.html', () => {
    expect(findPageFileProblems([], () => page('en'))).toEqual([
      'No page address was listed.',
    ]);
  });
});
