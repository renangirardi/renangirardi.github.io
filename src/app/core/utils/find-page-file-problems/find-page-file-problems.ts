import { languageOfAddress } from '../page-language/page-language';

const BASE = /<base\s+href="\/"\s*\/?>/;
const LANGUAGE = /<html\b[^>]*?\slang="([^"]*)"/;

/**
 * What is wrong with the page files of a build, one line each, naming the file.
 * `addresses` are those other than `/`, and an empty list is a problem itself.
 * `readPage` takes a path inside the build and gives `undefined` if no file is
 * there.
 */
export function findPageFileProblems(
  addresses: readonly string[],
  readPage: (file: string) => string | undefined,
): string[] {
  if (addresses.length === 0) return ['No page address was listed.'];
  const files = [
    ['index.html', '/'],
    ['404.html', '/'],
    ...addresses.flatMap((address) => [
      [`${address.slice(1)}.html`, address],
      [`${address.slice(1)}/index.html`, address],
    ]),
  ];
  return files.flatMap(([file, address]) =>
    problemsOfPage(readPage(file), languageOfAddress(address)).map(
      (problem) => `${file}: ${problem}`,
    ),
  );
}

function problemsOfPage(page: string | undefined, language: string): string[] {
  if (page === undefined) return ['missing'];
  const found = LANGUAGE.exec(page)?.[1];
  return [
    ...(BASE.test(page) ? [] : ['no <base href="/">']),
    ...(found === language
      ? []
      : [`<html lang> is "${found ?? ''}", expected "${language}"`]),
  ];
}
