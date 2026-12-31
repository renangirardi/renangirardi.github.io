// The edge cases of the `not-found-page` Brief, with the addresses written as
// the Brief has them.
import { enlarged, inWidth } from '../testing/layout';
import {
  ENGLISH,
  notFoundPage,
  PAGE,
  PORTUGUESE,
} from '../testing/not-found-expected';
import { restoreDocument } from '../testing/restore-document';
import { startApp } from '../testing/start-app';

describe('not-found-page edge cases', () => {
  restoreDocument();
  const site = startApp();
  const { all, drawn, expectNotFound } = notFoundPage(site);

  const lookAlikes: [string, typeof ENGLISH][] = [
    ['/pt/cv', PORTUGUESE],
    ['/ptx', ENGLISH],
    ['/PT', ENGLISH],
    ['/pt/pt', PORTUGUESE],
    ['/projects/This-Site', ENGLISH],
    ['/projects/this-site/x', ENGLISH],
    ['/about.html', ENGLISH],
    ['/pt.html', ENGLISH],
    ['/404.html', ENGLISH],
  ];
  for (const [address, expected] of lookAlikes) {
    it(`has no other page at ${address}`, async () => {
      await site.open(address);

      expectNotFound(expected);
      expect(site.address()).toBe(address);
    });
  }

  const slashed: [string, string, typeof ENGLISH][] = [
    ['/nope/', '/nope', ENGLISH],
    ['/pt/projects/nope/', '/pt/projects/nope', PORTUGUESE],
  ];
  for (const [typed, kept, expected] of slashed) {
    it(`drops the trailing slash of ${typed}`, async () => {
      await site.open(typed);

      expectNotFound(expected);
      expect(site.address()).toBe(kept);
    });
  }

  // Address, the language it is in, and where the language link leads.
  const suffixed: [string, typeof ENGLISH, string][] = [
    ['/nope', ENGLISH, '/pt/nope'],
    ['/pt/nope', PORTUGUESE, '/nope'],
    ['/nope?x=1&x=2#top', ENGLISH, '/pt/nope?x=1&x=2#top'],
    ['/nope?lang=pt-BR', ENGLISH, '/pt/nope?lang=pt-BR'],
    ['/pt/nope?lang=#unknown', PORTUGUESE, '/nope?lang=#unknown'],
  ];
  for (const [address, expected, other] of suffixed) {
    it(`keeps ${address} in the language link only, not in the ways out`, async () => {
      await site.open(address);

      expectNotFound(expected);
      expect(site.address()).toBe(address);
      expect(site.element('a.nav__language').getAttribute('href')).toBe(other);
    });
  }

  for (const address of ['/nope', '/pt/nope', '/a/b/c']) {
    it(`marks no link of the header at ${address}`, async () => {
      await site.open(address);

      expect(all('header .nav [aria-current]')).toEqual([]);
    });
  }

  const undecodable = ['/100%', '/pt/%zz', '/nope?a=%', '/nope#%'];
  for (const address of undecodable) {
    it(`opens Home, in English, at ${address}`, async () => {
      await site.open(address);

      await site.arrive('/');
      expect(drawn()).toEqual(['app-homepage']);
      expect(document.documentElement.lang).toBe('en');
    });
  }

  it('keeps the texts and links in place when the illustration does not load', async () => {
    await site.open('/nope');
    const image = site.element<HTMLImageElement>(`${PAGE} img`);
    await image.decode();
    const places = () =>
      all(`${PAGE} :is(h1, p, a)`).map((element) =>
        JSON.stringify(element.getBoundingClientRect()),
      );
    const before = places();

    const failed = new Promise((done) => image.addEventListener('error', done));
    image.src = 'data:image/svg+xml,broken';
    await failed;

    expect(places()).toEqual(before);
  });

  it('wraps enlarged text, inside a word if needed, at 320 px', async () => {
    await site.open('/pt/nope');

    const page = site.element(PAGE);
    const result = inWidth(page, 320, () => enlarged(page, 320, 'h1, p, a'));

    expect(result).toEqual({
      texts: 4,
      outside: [],
      covering: [],
      overflow: 0,
    });
  });
});
