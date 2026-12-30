// The `resume-certificates` Brief, criteria 1, 2 and 4 for the degrees, and the
// order of the page. Layout and motion are in the `.layout` spec. The texts and
// addresses are written from the Brief, never read from the app.
import { TestBed } from '@angular/core/testing';

import { mountApp } from '../../../../../testing/mount-app';
import { restoreDocument } from '../../../../../testing/restore-document';
import {
  ENGLISH,
  INSTITUTIONS,
  PORTUGUESE,
  YEARS,
} from '../../../../../testing/resume-education-expected';
import { CvEducationComponent } from './cv-education.component';

// Found by component, so that a missing `lang` fails.
const DEGREES = 'app-cv-education';

// A line break inside a text is one space.
const oneSpaced = (texts: string[]) =>
  texts.map((text) => text.replace(/\s+/g, ' '));

const allTexts = (expected: typeof ENGLISH) => [
  expected.heading,
  ...expected.degrees.flatMap((degree, i) => [
    YEARS[i],
    INSTITUTIONS[i][0],
    degree.course,
    degree.description,
    ...degree.tags,
  ]),
];

describe('Résumé degrees on the site', () => {
  restoreDocument();
  const site = mountApp();

  const component = () => site.app.querySelector<HTMLElement>(DEGREES)!;
  const outer = () => component().firstElementChild!;
  const all = (selector: string) =>
    Array.from(component().querySelectorAll<HTMLElement>(selector));
  const tagNames = (elements: ArrayLike<Element>) =>
    Array.from(elements, (e) => e.tagName);
  const shownTexts = () => oneSpaced(site.textsOf(DEGREES));
  const links = () =>
    all('a').map((a) => [
      a.textContent!.trim(),
      a.getAttribute('href'),
      a.getAttribute('target'),
    ]);
  const expectedLinks = INSTITUTIONS.map(([name, url]) => [
    name,
    url,
    '_blank',
  ]);

  for (const expected of [ENGLISH, PORTUGUESE]) {
    const { address, lang } = expected;

    // Criterion 1: texts, links and order.
    it(`shows the approved heading and degrees, in order, when ${address} is opened directly`, async () => {
      await site.open(address);

      expect(shownTexts()).toEqual(allTexts(expected));
    });

    it(`links each institution's name to its site, in a new tab, at ${address}`, async () => {
      await site.open(address);

      expect(links()).toEqual(expectedLinks);
    });

    it(`has summary, skills, experience, degrees and certificates, in that order, at ${address}`, async () => {
      await site.open(address);

      const sections = site.app.querySelectorAll(
        'app-cv-summary, app-cv-skills, app-cv-experience, app-cv-education, app-cv-certificates',
      );
      expect(tagNames(sections)).toEqual([
        'APP-CV-SUMMARY',
        'APP-CV-SKILLS',
        'APP-CV-EXPERIENCE',
        'APP-CV-EDUCATION',
        'APP-CV-CERTIFICATES',
      ]);
      const block = component().parentElement!;
      expect(block.classList).toContain('cv-education-container');
      expect(tagNames(block.children)).toEqual([
        'APP-CV-EDUCATION',
        'APP-CV-CERTIFICATES',
      ]);
    });

    it(`has no sort control at ${address}`, async () => {
      await site.open(address);

      expect(site.app.querySelectorAll('select').length).toBe(0);
      expect(all('select, button, input').length).toBe(0);
    });

    // Criterion 2: structure.
    it(`has one h2, then one list of three items, at ${address}`, async () => {
      await site.open(address);

      const headings = all('h1, h2, h3, h4, h5, h6, [role="heading"]');
      expect(tagNames(headings)).toEqual(['H2', 'H3', 'H3', 'H3']);
      const lists = all('ul, ol').filter(
        (list) => !list.parentElement!.closest('ul, ol'),
      );
      expect(tagNames(lists)).toEqual(['UL']);
      expect(
        headings[0].compareDocumentPosition(lists[0]) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
      expect(tagNames(lists[0].children)).toEqual(['LI', 'LI', 'LI']);
    });

    it(`gives each degree a logo, years, institution, one h3, one p and one ul of tags at ${address}`, async () => {
      await site.open(address);

      const found = all('ul:has(h3) > li').map((item) => ({
        parts: tagNames(item.querySelectorAll('img, a, h3, p, ul')),
        logo: item.querySelector('img')!.getAttribute('src'),
        years: item.querySelector('a')!.previousElementSibling!.textContent,
        institution: item.querySelector('a')!.textContent!.trim(),
        tags: Array.from(item.querySelectorAll('ul > li'), (tag) =>
          tag.textContent!.trim(),
        ),
      }));

      expect(found).toEqual(
        expected.degrees.map(({ tags }, i) => ({
          parts: ['IMG', 'A', 'H3', 'P', 'UL'],
          logo: INSTITUTIONS[i][2],
          years: YEARS[i],
          institution: INSTITUTIONS[i][0],
          tags,
        })),
      );
    });

    it(`has the three logos as its only images, as decoration and not links, at ${address}`, async () => {
      await site.open(address);

      expect(
        all('img').map((img) => [
          img.getAttribute('src'),
          img.getAttribute('alt'),
          img.closest('a'),
        ]),
      ).toEqual(INSTITUTIONS.map(([, , logo]) => [logo, '', null]));
      expect(all('svg, picture, canvas, i, app-tag').length).toBe(0);
      const pictured = all('*').filter(
        (e) => getComputedStyle(e).backgroundImage !== 'none',
      );
      expect(pictured).toEqual([]);
    });

    it(`has the three institutions as its only Tab stops at ${address}`, async () => {
      await site.open(address);

      expect(all('*').filter((e) => e.tabIndex >= 0)).toEqual(all('a'));
      expect(all('a').length).toBe(3);
    });

    // Criterion 4: language marking.
    it(`marks itself ${lang} and each institution's name pt-BR at ${address}`, async () => {
      await site.open(address);

      expect(component().children.length).toBe(1);
      expect(outer().getAttribute('lang')).toBe(lang);
      expect(all('[lang]')).toEqual([outer() as HTMLElement, ...all('a')]);
      for (const node of site.textNodes(DEGREES)) {
        const around = node.parentElement!.closest('[lang]')!;
        expect(around.getAttribute('lang'))
          .withContext(node.data.trim())
          .toBe(node.parentElement!.closest('a') ? 'pt-BR' : lang);
      }
    });
  }

  for (const [from, to] of [
    [ENGLISH, PORTUGUESE],
    [PORTUGUESE, ENGLISH],
  ]) {
    it(`changes texts and language from ${from.address} to ${to.address} without a reload`, async () => {
      await site.open(from.address);

      await site.open(to.address);

      expect(shownTexts()).toEqual(allTexts(to));
      expect(links()).toEqual(expectedLinks);
      expect(outer().getAttribute('lang')).toBe(to.lang);
    });
  }

  // Edge case: a query string or fragment changes nothing.
  for (const [address, expected] of [
    ['/resume?x=1', ENGLISH],
    ['/pt/resume#top', PORTUGUESE],
  ] as const) {
    it(`shows the texts of ${expected.address} at ${address}`, async () => {
      await site.open(address);

      expect(shownTexts()).toEqual(allTexts(expected));
    });
  }
});

describe('CvEducationComponent logo tile', () => {
  it('stays white behind the dark university logos', async () => {
    await TestBed.configureTestingModule({
      imports: [CvEducationComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(CvEducationComponent);
    fixture.detectChanges();
    const tiles = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('img'),
      (img) => getComputedStyle(img.parentElement!).backgroundColor,
    );

    expect(tiles).toEqual(Array(3).fill('rgb(255, 255, 255)'));
  });
});
