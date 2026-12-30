// The `resume-skills` Brief, criteria 1 to 3 and its edge case about the query
// string and fragment. Layout and motion are in the `.layout` spec. The texts
// are written from the Brief, never read from the app.
import { mountApp } from '../../../../../testing/mount-app';
import { restoreDocument } from '../../../../../testing/restore-document';

const ENGLISH = {
  address: '/resume',
  lang: 'en',
  heading: 'Skills',
  groups: [
    [
      'Front-end',
      'Angular',
      'TypeScript',
      'JavaScript',
      'HTML',
      'CSS',
      'React',
      'Next.js',
    ],
    ['Mobile', 'React Native', 'Expo'],
    ['Back-end', 'Node.js', 'Express', 'MongoDB'],
    [
      'Product and design',
      'Figma',
      'UX research',
      'A/B testing with Adobe Target',
    ],
    ['AI in development', 'Claude Code', 'Agent orchestration'],
    [
      'Languages',
      'Portuguese (native)',
      'English (advanced)',
      'Spanish (intermediate)',
    ],
  ],
};
const PORTUGUESE: typeof ENGLISH = {
  address: '/pt/resume',
  lang: 'pt-BR',
  heading: 'Habilidades',
  groups: [
    ENGLISH.groups[0],
    ENGLISH.groups[1],
    ENGLISH.groups[2],
    [
      'Produto e design',
      'Figma',
      'Pesquisa de UX',
      'Testes A/B com Adobe Target',
    ],
    ['IA no desenvolvimento', 'Claude Code', 'Orquestração de agentes'],
    [
      'Idiomas',
      'Português (nativo)',
      'Inglês (avançado)',
      'Espanhol (intermediário)',
    ],
  ],
};

// Found by component, so that a missing `lang` fails.
const SKILLS = 'app-cv-skills';

describe('Résumé skills on the site', () => {
  restoreDocument();
  const site = mountApp();

  const component = () => site.app.querySelector<HTMLElement>(SKILLS)!;
  const all = (selector: string) =>
    Array.from(component().querySelectorAll<HTMLElement>(selector));
  const tags = (elements: ArrayLike<Element>) =>
    Array.from(elements, (e) => e.tagName);

  const expectTexts = (expected: typeof ENGLISH) =>
    expect(site.textsOf(SKILLS)).toEqual([
      expected.heading,
      ...expected.groups.flat(),
    ]);

  for (const expected of [ENGLISH, PORTUGUESE]) {
    const { address, lang } = expected;

    // Criterion 1: texts. The exact list leaves no room for a percentage,
    // "Core Competencies" or a soft skill.
    it(`shows the approved heading, groups and items, in order, when ${address} is opened directly`, async () => {
      await site.open(address);

      expectTexts(expected);
    });

    // Criterion 2: order, structure and no control.
    it(`is after the summary, in its block, and before the experience at ${address}`, async () => {
      await site.open(address);
      const block = component().parentElement!;

      expect(component().previousElementSibling!.tagName).toBe(
        'APP-CV-SUMMARY',
      );
      expect(component().nextElementSibling).toBeNull();
      expect(
        block.nextElementSibling!.querySelector('app-cv-experience'),
      ).not.toBeNull();
    });

    it(`has one h2, then one list of six groups, each one h3 and then one ul of items, at ${address}`, async () => {
      await site.open(address);

      const headings = all('h1, h2, h3, h4, h5, h6, [role="heading"]');
      expect(tags(headings)).toEqual(['H2', ...Array(6).fill('H3')]);
      const lists = all('ul, ol').filter(
        (list) => !list.parentElement!.closest('ul, ol'),
      );
      expect(tags(lists)).toEqual(['UL']);
      expect(
        headings[0].compareDocumentPosition(lists[0]) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
      expect(
        Array.from(lists[0].children, (group) => ({
          group: group.tagName,
          parts: tags(group.children),
          items: tags(group.querySelector('ul')!.children),
        })),
      ).toEqual(
        expected.groups.map(([, ...items]) => ({
          group: 'LI',
          parts: ['H3', 'UL'],
          items: Array(items.length).fill('LI'),
        })),
      );
    });

    it(`has no image, icon, link, button or other Tab stop at ${address}`, async () => {
      await site.open(address);

      expect(
        all(
          'img, svg, picture, canvas, i, app-tag, app-simple-icons, .material-symbols-outlined',
        ).length,
      ).toBe(0);
      expect(
        all(
          'a, button, input, select, [role="link"], [role="button"], app-button',
        ).length,
      ).toBe(0);
      expect(all('*').filter((e) => e.tabIndex >= 0)).toEqual([]);
      const drawn = all('*').filter((element) =>
        [undefined, '::before', '::after'].some((pseudo) => {
          const style = getComputedStyle(element, pseudo);
          return (
            style.backgroundImage !== 'none' ||
            (pseudo !== undefined && style.content !== 'none')
          );
        }),
      );
      expect(drawn).toEqual([]);
    });

    // Criterion 3: language marking. The language around each text of the page
    // is checked in `app.texts.spec.ts`.
    it(`marks itself once, on its outer element, as ${lang} at ${address}`, async () => {
      await site.open(address);

      const outer = component().firstElementChild as HTMLElement;
      expect(component().children.length).toBe(1);
      expect(all('[lang]')).toEqual([outer]);
      expect(outer.getAttribute('lang')).toBe(lang);
    });
  }

  for (const [from, to] of [
    [ENGLISH, PORTUGUESE],
    [PORTUGUESE, ENGLISH],
  ]) {
    it(`changes texts and language from ${from.address} to ${to.address} without a reload`, async () => {
      await site.open(from.address);

      await site.open(to.address);

      expectTexts(to);
      expect(component().firstElementChild!.getAttribute('lang')).toBe(to.lang);
    });
  }

  // Edge case: a query string or fragment changes nothing.
  for (const [address, expected] of [
    ['/resume?x=1', ENGLISH],
    ['/pt/resume#top', PORTUGUESE],
  ] as const) {
    it(`shows the texts of ${expected.address} at ${address}`, async () => {
      await site.open(address);

      expectTexts(expected);
    });
  }
});
