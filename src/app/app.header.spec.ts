// Criteria 1 to 3 of the `site-header` Brief. Expected texts and addresses are
// written here as the Brief has them, never read from the application. What
// "Contact" does is in `app.contact.spec.ts`, and where the language link
// leads, and that it reloads, in `app.language-link.spec.ts`.
import { TestBed } from '@angular/core/testing';

import { PORTFOLIO } from './core/content/portfolio';
import { PortfolioService } from './core/services/portfolio.service';
import { rgb, styleOf } from '../testing/layout';
import { mountApp } from '../testing/mount-app';
import { restoreDocument } from '../testing/restore-document';
import { startApp } from '../testing/start-app';
import { nextFrames } from '../testing/scrolled-page';
import { colors } from '../styles/tokens';

const BAR = {
  en: {
    lang: 'en',
    other: 'pt-BR',
    texts: ['Renan Girardi', 'Projects', 'Résumé', 'About', 'Contact', 'PT'],
    label: 'PT: ver em português',
  },
  pt: {
    lang: 'pt-BR',
    other: 'en',
    texts: ['Renan Girardi', 'Projetos', 'Currículo', 'Sobre', 'Contato', 'EN'],
    label: 'EN: view in English',
  },
};

const PROJECT = `/projects/${PORTFOLIO[0].route}`;
const inPortuguese = (english: string) =>
  english === '/' ? '/pt' : `/pt${english}`;

// Every page of the site, in English.
const PAGES = [
  '/',
  '/projects',
  '/resume',
  '/about',
  ...PORTFOLIO.map(({ route }) => `/projects/${route}`),
];

describe('site-header criterion 1: the bar of every page', () => {
  restoreDocument();
  const site = mountApp();

  const all = (selector: string) =>
    Array.from(site.app.querySelectorAll<HTMLElement>(selector));

  function expectBar(bar: (typeof BAR)['en']): void {
    expect(all('header').length).toBe(1);
    expect(all('header nav').length).toBe(1);
    expect(all('nav > ul').length).toBe(1);
    expect(all('nav li').map((item) => item.querySelectorAll('a').length))
      .withContext('links of each list item')
      .toEqual([1, 1, 1, 1, 1]);
    expect(all('header a').length).toBe(6);
    expect(all('header :is(h1, button)')).toEqual([]);
    expect(site.textsOf('header')).toEqual(bar.texts);
    const language = all('nav li a')[4];
    for (const node of site.textNodes('header')) {
      expect(node.parentElement!.closest('[lang]')!.getAttribute('lang'))
        .withContext(node.data.trim())
        .toBe(node.parentElement === language ? bar.other : bar.lang);
    }
    expect(language.getAttribute('aria-label')).toBe(bar.label);
  }

  for (const english of PAGES) {
    for (const [address, bar] of [
      [english, BAR.en],
      [inPortuguese(english), BAR.pt],
    ] as const) {
      it(`shows the bar, and one h1 on the page, when ${address} opens`, async () => {
        await site.open(address);

        expectBar(bar);
        expect(all('h1').length).toBe(1);
      });
    }
  }

  for (const english of ['/', '/projects', '/resume', '/about', PROJECT]) {
    it(`changes the texts of the same bar from ${english} to Portuguese and back without a reload`, async () => {
      await site.open(english);
      const header = all('header')[0];

      await site.open(inPortuguese(english));
      expectBar(BAR.pt);
      await site.open(english);
      expectBar(BAR.en);

      expect(all('header')[0]).toBe(header);
    });
  }

  it('shows the bar at an unknown project', async () => {
    spyOn(
      TestBed.inject(PortfolioService),
      'getPortfolioItemByRoute',
    ).and.returnValue(new Promise<never>(() => undefined));

    await site.open('/projects/nope');

    expectBar(BAR.en);
  });
});

describe('site-header criterion 2: the links of the bar', () => {
  restoreDocument();
  const site = startApp();

  const links = () =>
    Array.from(site.app.querySelectorAll<HTMLAnchorElement>('header a'));

  // The logo and the three pages, in the order of the bar.
  const addresses = {
    en: ['/', '/projects', '/resume', '/about'],
    pt: ['/pt', '/pt/projects', '/pt/resume', '/pt/about'],
  };

  // Clicks as a visitor does, and reports whether the browser was left to
  // follow the link, which would reload the page. It never does here.
  function click(element: HTMLElement, keys: MouseEventInit = {}): boolean {
    let reloads = false;
    const stop = (event: Event) => {
      reloads = !event.defaultPrevented;
      event.preventDefault();
    };
    window.addEventListener('click', stop);
    try {
      element.dispatchEvent(
        new MouseEvent('click', { bubbles: true, cancelable: true, ...keys }),
      );
    } finally {
      window.removeEventListener('click', stop);
    }
    return reloads;
  }

  for (const [from, expected] of [
    [PROJECT, addresses.en],
    [inPortuguese(PROJECT), addresses.pt],
  ] as const) {
    expected.forEach((address, index) => {
      it(`leads from ${from} to ${address} without a reload`, async () => {
        await site.open(from);
        const header = site.element('header');
        const link = links()[index];
        expect(link.getAttribute('href')).toBe(address);

        const reloads = click(link);
        await site.arrive(address);

        expect(reloads).toBeFalse();
        expect(site.element('header')).toBe(header);
      });
    });
  }

  // Enter cannot be pressed from a test: the browser turns it into a click on
  // an anchor with an address, so the links are checked to be that.
  it('are all anchors with an address that take the focus, for Enter to follow', async () => {
    await site.open('/about');

    for (const link of links()) {
      link.focus();

      expect(document.activeElement).withContext(link.outerHTML).toBe(link);
      expect(link.getAttribute('href')).toBeTruthy();
      expect(link.tabIndex).toBe(0);
    }
  });

  for (const key of ['ctrlKey', 'metaKey', 'shiftKey', 'altKey'] as const) {
    it(`leaves a click with ${key} on the logo and the pages to the browser`, async () => {
      await site.open('/about');

      const reloads = links()
        .slice(0, 4)
        .map((link) => click(link, { [key]: true }));
      await nextFrames();

      expect(reloads).toEqual([true, true, true, true]);
      expect(site.address()).toBe('/about');
    });
  }

  it('stays on the page, with no reload, on a click on the link of that page', async () => {
    await site.open('/about');
    const page = site.element('router-outlet + *');

    const reloads = click(links()[3]);
    await nextFrames();

    expect(reloads).toBeFalse();
    expect(site.address()).toBe('/about');
    expect(site.element('router-outlet + *')).toBe(page);
  });
});

// The text, the mark and whether it is underlined, of each link that has
// `aria-current` or an underline.
function marked(app: HTMLElement): [string, string | null, boolean][] {
  return Array.from(app.querySelectorAll('header a'))
    .map((link): [string, string | null, boolean] => [
      link.textContent!.trim(),
      link.getAttribute('aria-current'),
      styleOf(link).textDecorationLine === 'underline',
    ])
    .filter(([, mark, underlined]) => mark !== null || underlined);
}

describe('site-header criterion 3: the current page', () => {
  restoreDocument();
  const site = mountApp();

  // Address, the text of the only marked link, and its mark.
  const rows: [string, string, 'page' | 'true'][] = [
    ['/projects', 'Projects', 'page'],
    ['/resume', 'Résumé', 'page'],
    ['/about', 'About', 'page'],
    ['/pt/projects', 'Projetos', 'page'],
    ['/pt/resume', 'Currículo', 'page'],
    ['/pt/about', 'Sobre', 'page'],
    ...PORTFOLIO.flatMap(({ route }): [string, string, 'true'][] => [
      [`/projects/${route}`, 'Projects', 'true'],
      [`/pt/projects/${route}`, 'Projetos', 'true'],
    ]),
    ['/about?x=1', 'About', 'page'],
    ['/about#top', 'About', 'page'],
    ['/pt/resume?x=1#top', 'Currículo', 'page'],
    [`${PROJECT}?x=1#top`, 'Projects', 'true'],
    // Old addresses, forwarded.
    ['/cv', 'Résumé', 'page'],
    ['/portfolio?x=1', 'Projects', 'page'],
  ];
  for (const [address, text, mark] of rows) {
    it(`marks only "${text}", with "${mark}", on ${address}`, async () => {
      await site.open(address);

      expect(marked(site.app)).toEqual([[text, mark, true]]);
    });
  }

  for (const address of ['/', '/pt', '/?x=1#top']) {
    it(`marks no link on Home, at ${address}`, async () => {
      await site.open(address);

      expect(marked(site.app)).toEqual([]);
    });
  }

  it('marks "Projects" with "true" at an unknown project', async () => {
    spyOn(
      TestBed.inject(PortfolioService),
      'getPortfolioItemByRoute',
    ).and.returnValue(new Promise<never>(() => undefined));

    await site.open('/projects/nope');

    expect(marked(site.app)).toEqual([['Projects', 'true', true]]);
  });

  it('underlines the current page in 2px of primary, its text staying white', async () => {
    await site.open('/about');

    const style = styleOf(site.app.querySelector('header a[aria-current]')!);

    expect(style.textDecorationColor).toBe(rgb(colors.primary));
    expect(style.textDecorationThickness).toBe('2px');
    expect(style.color).toBe(rgb(colors.textStrong));
  });
});

describe('site-header criterion 3: the mark as the visitor moves', () => {
  restoreDocument();
  const site = startApp();

  it('follows navigation and Back', async () => {
    await site.open('/about');

    site.element('.nav a[href="/projects"]').click();
    await site.arrive('/projects');
    expect(marked(site.app)).toEqual([['Projects', 'page', true]]);

    await site.router.navigateByUrl(PROJECT);
    await site.arrive(PROJECT);
    expect(marked(site.app)).toEqual([['Projects', 'true', true]]);

    site.element('a.header__link').click();
    await site.arrive('/');
    expect(marked(site.app)).toEqual([]);

    site.browser.back();
    await site.arrive(PROJECT);
    expect(marked(site.app)).toEqual([['Projects', 'true', true]]);

    site.browser.back();
    await site.arrive('/projects');
    site.browser.back();
    await site.arrive('/about');
    expect(marked(site.app)).toEqual([['About', 'page', true]]);
  });

  it('stays on the page when "Contact" adds its fragment', async () => {
    await site.open('/resume');

    site.element('.nav a[href$="#contact"]').click();
    await site.arrive('/resume#contact');

    expect(marked(site.app)).toEqual([['Résumé', 'page', true]]);
  });

  it('marks no link at an unknown address', async () => {
    await site.open('/nope');

    expect(site.app.querySelectorAll('header a').length).toBe(6);
    expect(marked(site.app)).toEqual([]);
  });
});
