// Criteria 1 and 3 of the `bilingual-texts` Brief. Expected texts are written
// here as the Brief's table has them, never read from the application.
import { NavigationEnd } from '@angular/router';
import { filter, firstValueFrom } from 'rxjs';

import { PORTFOLIO } from './core/content/portfolio';
import { mountApp } from '../testing/mount-app';
import { restoreDocument } from '../testing/restore-document';

type Language = 'en' | 'pt-BR';

const YEAR = 2031;

// Every text of the header and of the footer, in the order of the page. "menu"
// and "close" are icon names, the same in both languages.
const HEADER: Record<Language, string[]> = {
  en: [
    'Renan Girardi',
    'About me',
    'Curriculum vitæ',
    'Portfolio',
    'Português',
    'Contact',
    'menu',
    'close',
    'About me',
    'Curriculum vitæ',
    'Portfolio',
    'Contact',
    'Português',
  ],
  'pt-BR': [
    'Renan Girardi',
    'Sobre',
    'Currículo',
    'Projetos',
    'English',
    'Contato',
    'menu',
    'close',
    'Sobre',
    'Currículo',
    'Projetos',
    'Contato',
    'English',
  ],
};
const FOOTER: Record<Language, string[]> = {
  en: ['Renan Girardi', 'Copyright © 2031 Renan Girardi. All Rights Reserved.'],
  'pt-BR': [
    'Renan Girardi',
    'Copyright © 2031 Renan Girardi. Todos os direitos reservados.',
  ],
};

// Address, its language and its tab title.
const TITLED: [string, Language, string][] = [
  ['/', 'en', 'Renan Girardi - Homepage'],
  ['/about', 'en', 'Renan Girardi - About Me'],
  ['/resume', 'en', 'Renan Girardi - Curriculum vitæ'],
  ['/projects', 'en', 'Renan Girardi - Portfolio'],
  ['/contact', 'en', 'Renan Girardi - Contact'],
  ['/pt', 'pt-BR', 'Renan Girardi - Início'],
  ['/pt/about', 'pt-BR', 'Renan Girardi - Sobre'],
  ['/pt/resume', 'pt-BR', 'Renan Girardi - Currículo'],
  ['/pt/projects', 'pt-BR', 'Renan Girardi - Projetos'],
  ['/pt/contact', 'pt-BR', 'Renan Girardi - Contato'],
];

describe('The site in two languages: texts, titles and marking', () => {
  restoreDocument();
  // Before the app is mounted, so the footer reads this year.
  beforeEach(() => {
    spyOn(Date.prototype, 'getFullYear').and.returnValue(YEAR);
  });
  const site = mountApp();

  function languageAround(node: Node): string | null {
    return node.parentElement!.closest('[lang]')!.getAttribute('lang');
  }

  function expectMenuAndFooterIn(language: Language): void {
    expect(site.textsOf('app-header')).toEqual(HEADER[language]);
    expect(site.textsOf('app-footer')).toEqual(FOOTER[language]);
  }

  describe('texts and titles', () => {
    for (const [address, language, title] of TITLED) {
      it(`shows the ${language} menu, footer and title when ${address} opens`, async () => {
        await site.open(address);

        expectMenuAndFooterIn(language);
        expect(document.title).toBe(title);
        expect(document.documentElement.lang).toBe(language);
      });
    }

    // Each page to its pair and to another page of the other language.
    for (const direction of ['en', 'pt-BR'] as const) {
      it(`changes menu, footer and title on every move from ${direction} without a reload`, async () => {
        const from = TITLED.filter(([, language]) => language === direction);
        const to = TITLED.filter(([, language]) => language !== direction);

        for (const [index, first] of from.entries()) {
          for (const [address, language, title] of [first, to[index]]) {
            await site.open(address);

            expectMenuAndFooterIn(language);
            expect(document.title).withContext(address).toBe(title);
          }
        }
      });
    }

    it('changes them back with the Back button', async () => {
      site.router.initialNavigation();
      await site.open('/about');
      await site.open('/pt/resume');

      const returned = firstValueFrom(
        site.router.events.pipe(
          filter((event) => event instanceof NavigationEnd),
        ),
      );
      site.location.back();
      await returned;
      await site.settle();

      expectMenuAndFooterIn('en');
      expect(document.title).toBe('Renan Girardi - About Me');
      expect(site.router.url).toBe('/about');
    });

    const lists = [
      ['/projects', 'Renan Girardi - Portfolio'],
      ['/pt/projects', 'Renan Girardi - Projetos'],
    ];
    for (const [list, title] of lists) {
      it(`keeps the title of ${list} on a project opened from it`, async () => {
        await site.open(list);
        await site.open(`${list}/${PORTFOLIO[0].route}`);

        expect(document.title).toBe(title);
      });
    }

    for (const address of ['/projects', '/pt/projects']) {
      it(`leaves the tab title alone when a project under ${address} is opened directly`, async () => {
        document.title = 'Renan Girardi';

        await site.open(`${address}/${PORTFOLIO[0].route}`);

        expect(document.title).toBe('Renan Girardi');
      });
    }
  });

  describe('language marking', () => {
    const pages = [
      ...TITLED.map(([address, language]) => [address, language] as const),
      [`/projects/${PORTFOLIO[0].route}`, 'en'] as const,
      [`/pt/projects/${PORTFOLIO[0].route}`, 'pt-BR'] as const,
    ];
    for (const [address, language] of pages) {
      it(`marks every text of ${address} with its language`, async () => {
        const linkText = language === 'en' ? 'Português' : 'English';
        const named = language === 'en' ? 'pt-BR' : 'en';
        await site.open(address);

        const around = [
          ...site.textNodes('app-header'),
          ...site.textNodes('app-footer'),
        ].filter((node) => !['menu', 'close'].includes(node.data.trim()));
        for (const node of around) {
          const text = node.data.trim();
          expect(languageAround(node))
            .withContext(text)
            .toBe(text === linkText ? named : language);
        }
        const contents = site.textNodes('app-header + div');
        expect(contents.length).toBeGreaterThan(0);
        for (const node of contents) {
          // At /pt, four parts of Home are translated so far, and at
          // /pt/resume, five sections of the Résumé. The links of the degrees
          // and certificates have their own language, checked in their specs.
          if (
            node.parentElement!.closest(
              'app-cv-education a, app-cv-certificates a',
            ) !== null
          ) {
            continue;
          }
          const translated =
            (address === '/pt' &&
              node.parentElement!.closest(
                'app-homepage-opening, app-homepage-projects, app-homepage-approach, app-homepage-experience',
              ) !== null) ||
            (address === '/pt/resume' &&
              node.parentElement!.closest(
                'app-cv-summary > section:first-child, app-cv-skills, app-cv-experience, app-cv-education, app-cv-certificates',
              ) !== null);
          expect(languageAround(node))
            .withContext(node.data.trim())
            .toBe(translated ? 'pt-BR' : 'en');
        }
        expect(document.documentElement.lang).toBe(language);
      });
    }
  });
});
