import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CvSummaryComponent } from './cv-summary.component';
import { mountApp } from '../../../../../testing/mount-app';
import { restoreDocument } from '../../../../../testing/restore-document';

describe('CvSummaryComponent', () => {
  let component: CvSummaryComponent;
  let fixture: ComponentFixture<CvSummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CvSummaryComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CvSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

// The `resume-summary` Brief, criteria 1 to 3. Its "Look" table is in the
// `.layout` spec. The texts are written from the Brief, never read from the app.
const ENGLISH = {
  address: '/resume',
  lang: 'en',
  heading: 'Summary',
  button: 'Download résumé (PDF)',
  paragraph:
    'Senior fullstack engineer working with Angular, React and Node.js. I have worked with the web since 2010, when I started building sites in WordPress as a marketing analyst, and have been at Dell Technologies since 2020.',
};
const PORTUGUESE = {
  address: '/pt/resume',
  lang: 'pt-BR',
  heading: 'Resumo',
  button: 'Baixar currículo (PDF)',
  paragraph:
    'Engenheiro fullstack sênior, trabalho com Angular, React e Node.js. Trabalho com web desde 2010, quando comecei a criar sites em WordPress como analista de marketing, e estou na Dell Technologies desde 2020.',
};

const REMOVED = [
  'Career Objectives',
  'Professional Summary',
  'Work as a',
  'Frontend Developer with over',
  'My academic background',
  'With a proven track record',
];

// Found by position, so that a missing `lang` fails.
const SUMMARY = 'app-cv-summary > section:first-child';

describe('Résumé summary on the site', () => {
  restoreDocument();
  const site = mountApp();

  const find = (selector: string) =>
    site.app.querySelector<HTMLElement>(selector)!;
  const languagesAround = (selector: string) =>
    site
      .textNodes(selector)
      .map((node) =>
        node.parentElement!.closest('[lang]')!.getAttribute('lang'),
      );

  const expectTexts = (expected: typeof ENGLISH) => {
    expect(site.textsOf(SUMMARY)).toEqual([
      expected.heading,
      expected.paragraph,
      expected.button,
    ]);
    const page = site.app.textContent!.replace(/\s+/g, ' ');
    expect(REMOVED.filter((text) => page.includes(text))).toEqual([]);
  };

  for (const expected of [ENGLISH, PORTUGUESE]) {
    const { address, lang } = expected;

    it(`shows the approved texts and no removed one when ${address} is opened directly`, async () => {
      await site.open(address);

      expectTexts(expected);
    });

    it(`has one h2, then one p, no image and one link, before the skills at ${address}`, async () => {
      await site.open(address);
      const host = find('app-cv-summary');
      const section = find(SUMMARY);
      const all = Array.from(section.querySelectorAll<HTMLElement>('*'));

      expect(Array.from(host.children, (e) => e.tagName)).toEqual(['SECTION']);
      expect(
        Array.from(
          section.querySelectorAll('h1, h2, h3, h4, h5, h6, p'),
          (e) => e.tagName,
        ),
      ).toEqual(['H2', 'P']);
      expect(
        section.querySelectorAll(
          'img, svg, picture, canvas, i, button, [role], app-button',
        ).length,
      ).toBe(0);
      const links = Array.from(section.querySelectorAll('a'));
      expect(links.length).toBe(1);
      expect(all.filter((e) => e.tabIndex >= 0)).toEqual(links);
      expect(
        [section, ...all].filter(
          (e) => getComputedStyle(e).backgroundImage !== 'none',
        ),
      ).toEqual([]);
    });

    it(`has ${lang} around the summary at ${address}`, async () => {
      await site.open(address);

      expect(languagesAround(SUMMARY)).toEqual([lang, lang, lang]);
      expect(find(SUMMARY).getAttribute('lang')).toBe(lang);
      expect(find('app-cv-summary').querySelectorAll('[lang]').length).toBe(1);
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
      expect(languagesAround(SUMMARY)).toEqual([to.lang, to.lang, to.lang]);
    });
  }
});
