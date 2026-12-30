// Criteria 1 and 4 of the `contact-footer` Brief: the footer of every page, and
// the end of the Projects page. Its texts in each language, their `lang` and the
// change without a reload are in `app.texts.spec.ts`.
import { PORTFOLIO } from './core/content/portfolio';
import { moving } from '../testing/layout';
import { mountApp } from '../testing/mount-app';
import { restoreDocument } from '../testing/restore-document';

const TEXTS = {
  en: [
    'Want to talk about work or ideas?',
    'Message me on LinkedIn',
    '© 2031 Renan Girardi. Porto Alegre, Brazil.',
  ],
  pt: [
    'Quer falar de trabalho ou trocar ideias?',
    'Me escreva no LinkedIn',
    '© 2031 Renan Girardi. Porto Alegre, Brasil.',
  ],
};

describe('The footer of every page', () => {
  restoreDocument();
  beforeEach(() => {
    spyOn(Date.prototype, 'getFullYear').and.returnValue(2031);
  });
  const site = mountApp();

  const all = (selector: string) =>
    Array.from(site.app.querySelectorAll<HTMLElement>(selector));

  const english = [
    '/',
    '/about',
    '/resume',
    '/projects',
    ...PORTFOLIO.map(({ route }) => `/projects/${route}`),
  ];
  const addresses = english.flatMap((address) => [
    [address, TEXTS.en] as const,
    [address === '/' ? '/pt' : `/pt${address}`, TEXTS.pt] as const,
  ]);
  for (const [address, texts] of addresses) {
    it(`is the only footer of ${address}, with its texts in order`, async () => {
      await site.open(address);

      expect(all('footer').map((footer) => footer.id)).toEqual(['contact']);
      expect(site.textsOf('footer')).toEqual(texts);
      expect(
        all('footer :is(h1, h2, a, p, img)').map((e) => e.tagName),
      ).toEqual(['H2', 'A', 'P', 'IMG']);
    });
  }

  for (const address of ['/about', '/pt/about']) {
    it(`opens LinkedIn in a new tab from ${address}`, async () => {
      await site.open(address);

      const link = site.app.querySelector('footer a')!;

      expect(link.getAttribute('href')).toBe(
        'https://www.linkedin.com/in/renan-girardi-freitas-6603b01a1/',
      );
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener');
    });
  }

  it('has a drawing that loads, is decoration and has its size from the start', async () => {
    await site.open('/about');
    const drawing = site.app.querySelector<HTMLImageElement>('footer img')!;

    await drawing.decode();

    expect(drawing.getAttribute('alt')).toBe('');
    expect(drawing.getAttribute('width')).toBe('580');
    expect(drawing.getAttribute('height')).toBe('320');
    expect(drawing.naturalWidth).toBeGreaterThan(0);
    const { width, height } = drawing.getBoundingClientRect();
    expect(width / height).toBeCloseTo(580 / 320, 1);
  });

  it('keeps the space of a drawing that does not load', async () => {
    await site.open('/about');
    const drawing = site.app.querySelector<HTMLImageElement>('footer img')!;
    await drawing.decode();
    const { width, height } = drawing.getBoundingClientRect();
    const failed = new Promise((done) => (drawing.onerror = done));

    drawing.src = 'data:image/png;base64,AAAA';
    await failed;

    expect(height).toBeGreaterThan(0);
    expect(drawing.getBoundingClientRect().width).toBeCloseTo(width, 0);
    expect(drawing.getBoundingClientRect().height).toBeCloseTo(height, 0);
  });

  it('has nothing that moves', async () => {
    await site.open('/about');

    expect(moving(site.app.querySelector('footer')!)).toEqual([]);
  });

  for (const address of ['/projects', '/pt/projects']) {
    it(`ends ${address} with the project grid, then the footer`, async () => {
      await site.open(address);

      const page = site.app.querySelector('app-portfolio')!;
      const last = page.lastElementChild!;

      expect(last.querySelectorAll('.portfolio-item__container').length).toBe(
        PORTFOLIO.length,
      );
      expect(page.querySelector('app-next-page')).toBeNull();
      expect(
        page.closest('router-outlet + *')!.parentElement!.nextElementSibling,
      ).toBe(site.app.querySelector('app-footer'));
    });
  }

  for (const address of ['/resume', '/pt/resume']) {
    it(`leaves ${address} its next-page block`, async () => {
      await site.open(address);

      expect(all('app-next-page').length).toBe(1);
    });
  }

  for (const address of ['/about', '/pt/about']) {
    it(`leaves ${address} with no next-page block`, async () => {
      await site.open(address);

      expect(all('app-next-page').length).toBe(0);
    });
  }
});
