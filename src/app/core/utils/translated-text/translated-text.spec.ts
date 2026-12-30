import { listBlankTexts, textIn, TranslatedText } from './translated-text';

describe('textIn', () => {
  const greeting = { en: 'Hello', 'pt-BR': 'Olá' };

  it('gives the English side in English', () => {
    expect(textIn(greeting, 'en')).toBe('Hello');
  });

  it('gives the Portuguese side in Portuguese', () => {
    expect(textIn(greeting, 'pt-BR')).toBe('Olá');
  });

  const line = { en: '© {year} by {name}', 'pt-BR': '{name}, © {year}' };

  it('puts each value where its side names it', () => {
    const values = { year: 2031, name: 'Renan' };

    expect(textIn(line, 'en', values)).toBe('© 2031 by Renan');
    expect(textIn(line, 'pt-BR', values)).toBe('Renan, © 2031');
  });

  it('puts a value everywhere it is named', () => {
    const text = { en: '{n} and {n}', 'pt-BR': '{n} e {n}' };

    expect(textIn(text, 'en', { n: 2 })).toBe('2 and 2');
  });

  it('puts in a value that is zero or empty', () => {
    const text = { en: '[{a}][{b}]', 'pt-BR': '[{a}][{b}]' };

    expect(textIn(text, 'en', { a: 0, b: '' })).toBe('[0][]');
  });

  it('leaves the place of a value that was not given', () => {
    expect(textIn(line, 'en', { year: 2031 })).toBe('© 2031 by {name}');
    expect(textIn(line, 'en')).toBe('© {year} by {name}');
  });
});

// Criterion 4 of the `bilingual-texts` Brief: an empty or missing translation
// is found and named.
describe('listBlankTexts', () => {
  const blanks: [string, object, string[]][] = [
    ['an empty English side', { en: '', 'pt-BR': 'a' }, ['t (en)']],
    ['an empty Portuguese side', { en: 'a', 'pt-BR': '' }, ['t (pt-BR)']],
    ['a side with only spaces', { en: 'a', 'pt-BR': '   ' }, ['t (pt-BR)']],
    ['a side with only line breaks', { en: ' \n\t', 'pt-BR': 'a' }, ['t (en)']],
    ['a missing English side', { 'pt-BR': 'a' }, ['t (en)']],
    ['a missing Portuguese side', { en: 'a' }, ['t (pt-BR)']],
    ['two empty sides', { en: '', 'pt-BR': '' }, ['t (en)', 't (pt-BR)']],
  ];
  for (const [kind, text, expected] of blanks) {
    it(`names the text that has ${kind}`, () => {
      expect(listBlankTexts({ t: text })).toEqual(expected);
    });
  }

  it('accepts a text that is the same in both languages', () => {
    expect(listBlankTexts({ t: { en: 'Java', 'pt-BR': 'Java' } })).toEqual([]);
  });

  it('names a text inside objects and arrays by its path', () => {
    const content = {
      jobs: [
        { title: { en: 'Developer', 'pt-BR': 'Desenvolvedor' }, years: 2 },
        { title: { en: 'Intern', 'pt-BR': ' ' }, logo: null },
      ],
    };

    expect(listBlankTexts({ content })).toEqual([
      'content.jobs.1.title (pt-BR)',
    ]);
  });

  it('finds nothing where there is no text', () => {
    for (const value of [undefined, null, '', 0, [], {}]) {
      expect(listBlankTexts(value)).withContext(String(value)).toEqual([]);
    }
  });

  // Checked by `npm run typecheck`: each directive below fails the type check
  // if a text without that side starts to be accepted.
  it('cannot be given a TranslatedText without one of its sides', () => {
    // @ts-expect-error The Portuguese side is missing.
    const withoutPortuguese: TranslatedText = { en: 'a' };
    // @ts-expect-error The English side is missing.
    const withoutEnglish: TranslatedText = { 'pt-BR': 'a' };

    expect(listBlankTexts({ withoutPortuguese, withoutEnglish })).toEqual([
      'withoutPortuguese (pt-BR)',
      'withoutEnglish (en)',
    ]);
  });
});
