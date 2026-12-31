// Criteria 1 to 3 of the `not-found-page` Brief, with the addresses written as
// the Brief has them. Project names are the portfolio's. The edge cases are in
// `app.not-found-edge-cases.spec.ts`. "Contact" from the menu of
// this page is in `app.contact.spec.ts`, and the build's part (criterion 4) in
// the specs of `list-page-addresses` and `find-page-file-problems`.
import { PORTFOLIO } from './core/content/portfolio';
import { moving } from '../testing/layout';
import {
  ENGLISH,
  notFoundPage,
  PAGE,
  PORTUGUESE,
} from '../testing/not-found-expected';
import { restoreDocument } from '../testing/restore-document';
import { footerInView, waitFor } from '../testing/scrolled-page';
import { startApp } from '../testing/start-app';

describe('not-found-page on the site', () => {
  restoreDocument();
  const site = startApp();

  const { all, drawn, expectNotFound } = notFoundPage(site);

  // Clicks as a visitor does, and reports whether the browser was left to
  // follow the link, which would reload the page. It never does here.
  function click(element: HTMLElement): { reloads: boolean } {
    const result = { reloads: false };
    const stop = (event: Event) => {
      result.reloads = !event.defaultPrevented;
      event.preventDefault();
    };
    window.addEventListener('click', stop);
    try {
      element.dispatchEvent(
        new MouseEvent('click', { bubbles: true, cancelable: true }),
      );
    } finally {
      window.removeEventListener('click', stop);
    }
    return result;
  }

  async function goTo(address: string): Promise<void> {
    await site.router.navigateByUrl(address);
    await site.arrive(address);
  }

  async function backTo(address: string): Promise<void> {
    site.browser.back();
    await site.arrive(address);
  }

  const unknown: [string, typeof ENGLISH][] = [
    ['/nope', ENGLISH],
    ['/a/b/c', ENGLISH],
    ['/pt/nope', PORTUGUESE],
    ['/projects/nope', ENGLISH],
    ['/pt/projects/nope', PORTUGUESE],
  ];
  for (const [address, expected] of unknown) {
    it(`criterion 1: shows header, this page and footer at ${address}, which stays`, async () => {
      await site.open(address);

      expectNotFound(expected);
      expect(site.address()).toBe(address);
      expect(all('app-header').length).toBe(1);
      expect(all('app-footer').length).toBe(1);
      expect(site.element('app-header').offsetHeight).toBeGreaterThan(0);
      expect(site.element('app-footer').offsetHeight).toBeGreaterThan(0);
    });
  }

  it('criterion 1: has a heading, a paragraph, two real links and a decorative illustration', async () => {
    await site.open('/nope');

    expect(all(`${PAGE} :is(h1, p, a)`).map((e) => e.tagName)).toEqual([
      'H1',
      'P',
      'A',
      'A',
    ]);
    const images = all<HTMLImageElement>(`${PAGE} img`);
    expect(
      images.map((image) =>
        ['src', 'alt', 'width', 'height'].map((a) => image.getAttribute(a)),
      ),
    ).toEqual([['assets/images/homepage/abyss-eyes.svg', '', '640', '760']]);
    // Rejects if the file is not served or is not an image.
    await images[0].decode();
  });

  const ways = [
    ['/nope', 0, '/', 'app-homepage'],
    ['/nope', 1, '/projects', 'app-portfolio'],
    ['/pt/nope', 0, '/pt', 'app-homepage'],
    ['/pt/nope', 1, '/pt/projects', 'app-portfolio'],
  ] as const;
  for (const [from, index, to, page] of ways) {
    it(`criterion 1: leads from ${from} to ${to} with no reload`, async () => {
      await site.open(from);
      const header = site.element('header');

      const { reloads } = click(all(`${PAGE} a`)[index]);
      await site.arrive(to);

      expect(reloads).toBeFalse();
      expect(drawn()).toEqual([page]);
      expect(site.element('header')).toBe(header);
    });
  }

  // Address as typed, what stays in the bar, the page drawn and its language.
  const project = PORTFOLIO[0].route;
  const known: [string, string, string][] = [
    ['', 'app-homepage', 'en'],
    ['about', 'app-about-me', 'en'],
    ['resume', 'app-cv', 'en'],
    ['projects', 'app-portfolio', 'en'],
    ['pt', 'app-homepage', 'pt-BR'],
    ['pt/about', 'app-about-me', 'pt-BR'],
    ['pt/resume', 'app-cv', 'pt-BR'],
    ['pt/projects', 'app-portfolio', 'pt-BR'],
    ...PORTFOLIO.flatMap(({ route }): [string, string, string][] => [
      [`projects/${route}`, 'app-portfolio-item', 'en'],
      [`pt/projects/${route}`, 'app-portfolio-item', 'pt-BR'],
    ]),
  ];
  for (const [path, page, lang] of known) {
    // The home page alone keeps the slash of its own address.
    const typed = path === '' ? '/?x=1#a' : `/${path}/?x=1#a`;
    const kept = path === '' ? '/?x=1#a' : `/${path}?x=1#a`;
    it(`criterion 2: keeps the page of ${typed}`, async () => {
      await site.open(typed);

      expect(drawn()).toEqual([page]);
      expect(site.address()).toBe(kept);
      expect(document.documentElement.lang).toBe(lang);
    });
  }

  const old = [
    ['/about-me/', '/about', 'app-about-me'],
    ['/cv/', '/resume', 'app-cv'],
    ['/portfolio/', '/projects', 'app-portfolio'],
    [
      '/portfolio/portfolio-item/personal-website/',
      '/projects/this-site',
      'app-portfolio-item',
    ],
    [
      '/portfolio/portfolio-item/pantry-planner-mobile/',
      '/projects/pantry-planner',
      'app-portfolio-item',
    ],
    ['/contact/', '/#contact', 'app-homepage'],
  ];
  for (const [address, destination, page] of old) {
    it(`criterion 2: still forwards ${address} to ${destination}`, async () => {
      await site.open(address);

      await site.arrive(destination);
      expect(drawn()).toEqual([page]);
    });
  }

  it('criterion 3: updates page, texts, title and language from page to page, and on Back', async () => {
    await site.open('/about');

    await goTo('/nope');
    expectNotFound(ENGLISH);
    await goTo('/pt/nope');
    expectNotFound(PORTUGUESE);
    await goTo('/projects/nope');
    expectNotFound(ENGLISH);
    await goTo('/pt/resume');
    expect(drawn()).toEqual(['app-cv']);
    expect(document.title).toBe('Renan Girardi - Currículo');
    expect(document.documentElement.lang).toBe('pt-BR');

    await backTo('/projects/nope');
    expectNotFound(ENGLISH);
    await backTo('/pt/nope');
    expectNotFound(PORTUGUESE);
    await backTo('/nope');
    expectNotFound(ENGLISH);
    await backTo('/about');
    expect(drawn()).toEqual(['app-about-me']);
    expect(document.title).toBe('Renan Girardi - About');
    expect(document.documentElement.lang).toBe('en');
  });

  it('criterion 3: goes from an unknown project to a known one, and back', async () => {
    await site.open('/pt/projects/nope');

    await goTo(`/pt/projects/${project}`);
    expect(drawn()).toEqual(['app-portfolio-item']);

    await backTo('/pt/projects/nope');
    expectNotFound(PORTUGUESE);
  });

  for (const address of ['/nope', '/pt/nope', '/projects/nope']) {
    it(`criterion 3: shows the footer when ${address}#contact is opened`, async () => {
      await site.open(`${address}#contact`);

      await waitFor(footerInView, 'the footer in view');
      expect(drawn()).toEqual([PAGE]);
      expect(site.address()).toBe(`${address}#contact`);
    });
  }

  it('has no animation or transition', async () => {
    await site.open('/nope');

    expect(moving(site.element(PAGE))).toEqual([]);
  });
});
