// The `resume-certificates` Brief, criteria 1 to 4 for the certificates, and
// its edge cases. Layout and motion are in the `.layout` spec. The texts and
// addresses are written from the Brief and from the certificates as they were
// at 50fcf49, never read from the app.
import { TestBed } from '@angular/core/testing';

import { mountApp } from '../../../../../testing/mount-app';
import { restoreDocument } from '../../../../../testing/restore-document';
import {
  type Certificate,
  ENGLISH,
  HIGHLIGHTED,
  OTHERS,
  PORTUGUESE,
  SHOWN,
} from '../../../../../testing/resume-certificates-expected';
import { CvCertificatesComponent } from './cv-certificates.component';

// Found by component, so that a missing `lang` fails.
const CERTIFICATES = 'app-cv-certificates';

const textsOfCertificates = (certificates: readonly Certificate[]) =>
  certificates.flatMap(([name, issued]) => [name, issued]);
const closedTexts = (expected: typeof ENGLISH) => [
  expected.heading,
  ...HIGHLIGHTED.flatMap(([group, certificates]) => [
    group,
    ...textsOfCertificates(certificates),
  ]),
  expected.button,
];
const openTexts = (expected: typeof ENGLISH) => [
  ...closedTexts(expected),
  expected.others,
  ...textsOfCertificates(OTHERS),
];
const linksOf = (certificates: readonly Certificate[]) =>
  certificates.map(([name, , , url]) => [name, url, '_blank']);

describe('Résumé certificates on the site', () => {
  restoreDocument();
  const site = mountApp();

  const component = () => site.app.querySelector<HTMLElement>(CERTIFICATES)!;
  const outer = () => component().firstElementChild!;
  const all = (selector: string) =>
    Array.from(component().querySelectorAll<HTMLElement>(selector));
  const button = () => component().querySelector('button')!;
  const expanded = () => button().getAttribute('aria-expanded');
  const tagNames = (elements: ArrayLike<Element>) =>
    Array.from(elements, (e) => e.tagName);
  const shownTexts = () =>
    site.textsOf(CERTIFICATES).map((text) => text.replace(/\s+/g, ' '));
  const links = () =>
    all('a').map((a) => [
      a.textContent!.trim(),
      a.getAttribute('href'),
      a.getAttribute('target'),
    ]);
  // The Tab stops of the degrees and of the certificates, in order.
  const tabStops = () =>
    Array.from(
      site.app.querySelectorAll<HTMLElement>(
        'app-cv-education *, app-cv-certificates *',
      ),
    )
      .filter((e) => e.tabIndex >= 0)
      .map((e) =>
        e.tagName === 'BUTTON' ? 'button' : e.getAttribute('href')!,
      );

  async function toggle(): Promise<void> {
    button().click();
    await site.settle();
  }

  for (const expected of [ENGLISH, PORTUGUESE]) {
    const { address, lang } = expected;

    // Criterion 1: texts, links and order.
    it(`shows the heading, the four groups and the button, in order, when ${address} is opened directly`, async () => {
      await site.open(address);

      expect(shownTexts()).toEqual(closedTexts(expected));
    });

    it(`shows the other 12 after the button, in order, once opened at ${address}`, async () => {
      await site.open(address);

      await toggle();

      expect(shownTexts()).toEqual(openTexts(expected));
    });

    it(`links each of the 23 names to its certificate, in a new tab, at ${address}`, async () => {
      await site.open(address);
      expect(links()).toEqual(linksOf(SHOWN));

      await toggle();

      expect(links()).toEqual(linksOf([...SHOWN, ...OTHERS]));
    });

    // Criterion 2: structure.
    it(`has one h2, one list of four groups and then the button at ${address}`, async () => {
      await site.open(address);

      const headings = all('h1, h2, h3, h4, h5, h6, [role="heading"]');
      expect(tagNames(headings)).toEqual(['H2', 'H3', 'H3', 'H3', 'H3']);
      const column = headings[0].parentElement!;
      expect(tagNames(column.children)).toEqual(['H2', 'UL', 'BUTTON']);
      expect(
        Array.from(column.children[1].children, (group) => [
          group.tagName,
          ...tagNames(group.querySelectorAll('h3, ul')),
        ]),
      ).toEqual(Array(4).fill(['LI', 'H3', 'UL']));
    });

    it(`adds one h3 and one ul after the button once opened at ${address}`, async () => {
      await site.open(address);

      await toggle();

      const column = button().parentElement!;
      expect(tagNames(column.children)).toEqual(['H2', 'UL', 'BUTTON', 'DIV']);
      expect(
        tagNames(column.lastElementChild!.querySelectorAll('h3, ul')),
      ).toEqual(['H3', 'UL']);
    });

    it(`has no image file, closed or open, at ${address}`, async () => {
      await site.open(address);

      for (const state of ['closed', 'open']) {
        expect(all('img, picture, canvas, image, i, app-tag').length)
          .withContext(state)
          .toBe(0);
        const pictured = all('*').filter(
          (e) => getComputedStyle(e).backgroundImage !== 'none',
        );
        expect(pictured).withContext(state).toEqual([]);
        await toggle();
      }
    });

    // Criterion 3: "See all".
    it(`starts closed, with a native button that is not expanded, at ${address}`, async () => {
      await site.open(address);

      expect(all('button, [role="button"]')).toEqual([button()]);
      expect(button().type).toBe('button');
      expect(button().disabled).toBeFalse();
      expect(expanded()).toBe('false');
      expect(all('a').length).toBe(11);
    });

    it(`hides the arrow of the button from assistive technology at ${address}`, async () => {
      await site.open(address);

      const arrows = all('svg');
      expect(arrows.length).toBe(1);
      expect(arrows[0].parentElement).toBe(button());
      expect(arrows[0].getAttribute('aria-hidden')).toBe('true');
    });

    it(`has none of the other 12 in the page while closed at ${address}`, async () => {
      await site.open(address);

      const html = site.app.innerHTML;
      const found = OTHERS.filter(
        ([name, , , url]) => html.includes(name) || html.includes(url),
      );
      expect(found).toEqual([]);
      expect(html).not.toContain(expected.others);
    });

    it(`opens with a click and returns to the first state with another at ${address}`, async () => {
      await site.open(address);

      await toggle();
      expect(expanded()).toBe('true');
      expect(all('a').length).toBe(23);

      await toggle();
      expect(expanded()).toBe('false');
      expect(shownTexts()).toEqual(closedTexts(expected));
    });

    it(`keeps the focus on the button when it opens and closes at ${address}`, async () => {
      await site.open(address);
      document.body.appendChild(site.app);
      button().focus();
      const focused = document.activeElement;
      expect(focused).toBe(button());

      await toggle();
      expect(document.activeElement).toBe(focused);
      await toggle();
      expect(document.activeElement).toBe(focused);
      site.app.remove();
    });

    it(`says in the button the number of certificates shown when open at ${address}`, async () => {
      await site.open(address);

      await toggle();

      const said = Number(button().textContent!.match(/\d+/)![0]);
      expect(said).toBe(all('a').length);
    });

    it(`has as Tab stops 3 institutions, 11 certificates and the button, then 12 more, at ${address}`, async () => {
      await site.open(address);
      const closed = [
        'https://www.fiap.com.br/',
        'https://www.unisinos.br/',
        'https://www.ufrgs.br/',
        ...SHOWN.map(([, , , url]) => url),
        'button',
      ];
      expect(tabStops()).toEqual(closed);

      await toggle();

      expect(tabStops()).toEqual([
        ...closed,
        ...OTHERS.map(([, , , url]) => url),
      ]);
    });

    // Criterion 4: language marking.
    it(`marks each name with its own language and the rest ${lang} at ${address}`, async () => {
      await site.open(address);
      await toggle();
      const languages = new Map(
        [...SHOWN, ...OTHERS].map(([name, , language]) => [name, language]),
      );

      expect(component().children.length).toBe(1);
      expect(outer().getAttribute('lang')).toBe(lang);
      expect(all('[lang]')).toEqual([outer() as HTMLElement, ...all('a')]);
      let names = 0;
      for (const node of site.textNodes(CERTIFICATES)) {
        const text = node.data.trim();
        const link = node.parentElement!.closest('a');
        if (link) names++;
        expect(node.parentElement!.closest('[lang]')!.getAttribute('lang'))
          .withContext(text)
          .toBe(link ? languages.get(text)! : lang);
      }
      expect(names).toBe(23);
    });

    // Edge case: the MEAN certificate names two technologies.
    it(`shows the MEAN certificate once, under Angular, at ${address}`, async () => {
      await site.open(address);
      await toggle();
      const name = 'Angular & NodeJS - The MEAN Stack Guide';

      const found = all('a').filter((a) => a.textContent!.trim() === name);

      expect(found.length).toBe(1);
      expect(
        found[0].closest('li:has(h3)')!.querySelector('h3')!.textContent,
      ).toBe('Angular');
    });
  }

  for (const [from, to] of [
    [ENGLISH, PORTUGUESE],
    [PORTUGUESE, ENGLISH],
  ]) {
    it(`changes texts and language from ${from.address} to ${to.address} without a reload`, async () => {
      await site.open(from.address);

      await site.open(to.address);

      expect(shownTexts()).toEqual(closedTexts(to));
      expect(outer().getAttribute('lang')).toBe(to.lang);
    });

    // Edge case: changing language with the list open.
    it(`starts closed at ${to.address} after the list was open at ${from.address}`, async () => {
      await site.open(from.address);
      await toggle();

      await site.open(to.address);

      expect(expanded()).toBe('false');
      expect(shownTexts()).toEqual(closedTexts(to));
    });
  }

  it('starts closed again when the page is opened again', async () => {
    await site.open('/resume');
    await toggle();
    await site.open('/about');

    await site.open('/resume');

    expect(expanded()).toBe('false');
    expect(all('a').length).toBe(11);
  });

  // Edge case: a query string or fragment changes nothing.
  for (const [address, expected] of [
    ['/resume?x=1', ENGLISH],
    ['/pt/resume#top', PORTUGUESE],
  ] as const) {
    it(`shows the texts of ${expected.address} at ${address}`, async () => {
      await site.open(address);

      expect(shownTexts()).toEqual(closedTexts(expected));
    });
  }
});

describe('CvCertificatesComponent name', () => {
  it('is white with a yellow underline', async () => {
    await TestBed.configureTestingModule({
      imports: [CvCertificatesComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(CvCertificatesComponent);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;

    const link = getComputedStyle(page.querySelector('a')!);

    expect(link.color).toBe('rgb(255, 255, 255)');
    expect(link.textDecorationLine).toBe('underline');
    expect(link.textDecorationColor).toBe('rgb(246, 203, 69)');
  });
});
