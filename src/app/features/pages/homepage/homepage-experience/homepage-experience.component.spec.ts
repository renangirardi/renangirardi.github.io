// The `home-experience` Brief, criteria 1 to 4 and its edge cases. The texts
// are written here as the Brief's tables have them, never read from the
// application.
import { TestBed } from '@angular/core/testing';

import { HomepageExperienceComponent } from './homepage-experience.component';
import { LanguageService } from '../../../../core/services/language.service';
import { mountApp } from '../../../../../testing/mount-app';
import { inNarrowFrame } from '../../../../../testing/narrow-frame';
import { restoreDocument } from '../../../../../testing/restore-document';

const SECTION = 'app-homepage-experience';
const DELL = 'Dell Technologies';

const ENGLISH = {
  address: '/',
  lang: 'en',
  heading: 'Experience',
  paragraph:
    'Working with the web since 2010, when I started building sites in WordPress.',
  jobs: [
    ['2026 – now', 'Senior Software Engineer', DELL],
    ['2021 – 2026', 'Software Engineer', DELL],
    ['2020 – 2021', 'Digital Product Design Intern', DELL],
    ['2016 – 2020', 'Co-founder', 'Da Vinci Odontologia'],
    ['2013 – 2017', 'Consultant', 'CUP Business Consulting'],
    ['2010 – 2013', 'Marketing Analyst', 'Decision IT'],
  ],
};

const PORTUGUESE: typeof ENGLISH = {
  address: '/pt',
  lang: 'pt-BR',
  heading: 'Experiência',
  paragraph:
    'Trabalho com web desde 2010, quando comecei a criar sites em WordPress.',
  jobs: [
    ['2026 – hoje', 'Engenheiro de software sênior', DELL],
    ['2021 – 2026', 'Engenheiro de software', DELL],
    ['2020 – 2021', 'Estagiário de design de produto digital', DELL],
    ['2016 – 2020', 'Cofundador', 'Da Vinci Odontologia'],
    ['2013 – 2017', 'Consultor', 'CUP Business Consulting'],
    ['2010 – 2013', 'Analista de marketing', 'Decision IT'],
  ],
};

const allTexts = (page: typeof ENGLISH) => [
  page.heading,
  page.paragraph,
  ...page.jobs.flat(),
];

describe('Home experience on the site', () => {
  restoreDocument();
  const site = mountApp();

  const section = () => site.app.querySelector<HTMLElement>(SECTION)!;
  const langAround = (node: Node) =>
    node.parentElement!.closest('[lang]')!.getAttribute('lang');

  for (const expected of [ENGLISH, PORTUGUESE]) {
    const { address, lang } = expected;

    // Criterion 1: texts.
    it(`is right after the approach and last of Home at ${address}`, async () => {
      await site.open(address);

      expect(section().previousElementSibling).toBe(
        site.app.querySelector('app-homepage-approach'),
      );
      expect(section().nextElementSibling).toBeNull();
      expect(section().parentElement!.tagName).toBe('APP-HOMEPAGE');
    });

    it(`shows the approved texts, in order, when ${address} is opened directly`, async () => {
      await site.open(address);

      expect(site.textsOf(SECTION)).toEqual(allTexts(expected));
    });

    it(`has one h2 as its only heading at ${address}`, async () => {
      await site.open(address);

      const headings = section().querySelectorAll(
        'h1, h2, h3, h4, h5, h6, [role="heading"]',
      );
      expect(
        Array.from(headings, (h) => [h.tagName, h.textContent!.trim()]),
      ).toEqual([['H2', expected.heading]]);
    });

    it(`no longer shows the education summary or its buttons at ${address}`, async () => {
      await site.open(address);
      const home = site.app.querySelector('app-homepage')!.textContent!;

      for (const old of [
        'Education',
        'View the whole experience',
        'View all education',
        '+15 Certificates in different areas',
      ]) {
        expect(home).not.toContain(old);
      }
    });

    // Criterion 2: list, with no control.
    it(`lists six jobs, each with period, job and company, at ${address}`, async () => {
      await site.open(address);

      expect(section().querySelectorAll('ol, ul').length).toBe(1);
      const items = Array.from(section().querySelector('ol')!.children);
      expect(items.map((item) => item.tagName)).toEqual(Array(6).fill('LI'));
      expect(
        items.map((item) =>
          Array.from(item.children, (part) => part.textContent!.trim()),
        ),
      ).toEqual(expected.jobs);
    });

    it(`has no link, button or other Tab stop at ${address}`, async () => {
      await site.open(address);

      const all = Array.from(section().querySelectorAll<HTMLElement>('*'));
      expect(all.filter((element) => element.tabIndex >= 0)).toEqual([]);
      expect(
        section().querySelectorAll(
          'a, button, [role="link"], [role="button"], app-button',
        ).length,
      ).toBe(0);
    });

    // Criterion 3: language marking.
    it(`marks itself once, on its outer element, as ${lang} at ${address}`, async () => {
      await site.open(address);

      const marked = Array.from(section().querySelectorAll('[lang]'));
      expect(marked).toEqual([section().firstElementChild!]);
      expect(marked[0].getAttribute('lang')).toBe(lang);
    });

    it(`leaves every text of Home in ${lang} at ${address}`, async () => {
      await site.open(address);

      for (const node of site.textNodes('app-homepage')) {
        expect(langAround(node)).withContext(node.data.trim()).toBe(lang);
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

      expect(site.textsOf(SECTION)).toEqual(allTexts(to));
      expect(section().firstElementChild!.getAttribute('lang')).toBe(to.lang);
    });
  }

  for (const [address, expected] of [
    ['/?x=1', ENGLISH],
    ['/pt#top', PORTUGUESE],
  ] as const) {
    it(`ignores the query string or fragment of ${address}`, async () => {
      await site.open(address);

      expect(site.textsOf(SECTION)).toEqual(allTexts(expected));
    });
  }
});

async function render(): Promise<HTMLElement> {
  await TestBed.configureTestingModule({
    imports: [HomepageExperienceComponent],
  }).compileComponents();
  const fixture = TestBed.createComponent(HomepageExperienceComponent);
  fixture.detectChanges();
  return fixture.nativeElement;
}

// Lays the section out in a document of the given width, tall enough to have
// no scrollbar, and reads from it before removing it.
function inWidth<T>(page: HTMLElement, width: number, read: () => T): T {
  const frame = inNarrowFrame(page);
  const element = frame.window.frameElement as HTMLElement;
  element.style.width = `${width}px`;
  element.style.height = '3000px';
  const result = read();
  frame.remove();
  return result;
}

const styleOf = (element: Element) =>
  element.ownerDocument.defaultView!.getComputedStyle(element);
const box = (element: Element) => element.getBoundingClientRect();

// Where the list and the parts of each job are at the width of the page.
function placesIn(page: HTMLElement) {
  const root = page.ownerDocument.documentElement;
  const intro = page.querySelector('h2')!.parentElement!;
  const list = page.querySelector('ol')!;
  const jobs = Array.from(list.children, (item) => {
    const [period, job, company] = Array.from(item.children, box);
    return {
      jobBelow: job.top >= period.bottom,
      companyBelow: company.top >= job.bottom,
      companyAtStart: company.left === period.left,
    };
  });
  return {
    listBelow: box(list).top >= box(intro).bottom,
    jobs,
    overflow: root.scrollWidth - root.clientWidth,
  };
}

// Criterion 4 and the edge cases about layout.
describe('Home experience motion and layout', () => {
  // Criterion 4: motion.
  it('has no fade-in, animation or transition', async () => {
    const page = await render();

    const all = [page, ...Array.from(page.querySelectorAll('*'))];
    const moving = all.flatMap((element) =>
      [undefined, '::before', '::after']
        .map((pseudo) => getComputedStyle(element, pseudo))
        .filter(
          (style) =>
            style.animationName !== 'none' || style.transitionDuration !== '0s',
        )
        .map(() => element.className || element.tagName),
    );
    expect(moving).toEqual([]);
    expect(page.querySelector('.fade-in, [appFadeIn]')).toBeNull();
    expect(page.getAnimations({ subtree: true })).toEqual([]);
  });

  // Heading, paragraph, period, job, company.
  const sizes = [
    [375, ['32px', '17px', '16px', '20px', '17px']],
    [1280, ['52px', '17px', '16px', '20px', '17px']],
  ] as const;
  for (const [width, expected] of sizes) {
    it(`keeps the design's sizes over the global ones at ${width} px`, async () => {
      const page = await render();

      const found = inWidth(page, width, () =>
        Array.from(
          page.querySelectorAll('h2, p, li:first-child > *'),
          (element) => styleOf(element).fontSize,
        ),
      );

      expect(found).toEqual([...expected]);
    });
  }

  // Edge case: text at 200%. The heading is one long word.
  for (const width of [1280, 375, 320]) {
    it(`keeps the enlarged heading on the screen and off the list at ${width} px`, async () => {
      const page = await render();
      const heading = page.querySelector('h2')!;

      const found = inWidth(page, width, () => {
        heading.style.fontSize = `${2 * parseFloat(styleOf(heading).fontSize)}px`;
        const text = page.ownerDocument.createRange();
        text.selectNodeContents(heading);
        const list = box(page.querySelector('ol')!);
        const { right, bottom } = text.getBoundingClientRect();
        return {
          coversList: right > list.left && bottom > list.top,
          overflow: placesIn(page).overflow,
        };
      });

      expect(found).toEqual({ coversList: false, overflow: 0 });
    });
  }

  // For each width: the list below the text, the job below the period, the
  // company below the job, starting where the period does.
  const layouts = [
    ['puts text and list side by side, each job on one line', 1280, 'no'],
    ['puts the company below the period, beside the text', 1050, 'wrap'],
    ['puts the list below the text, each job on one line', 900, 'below'],
    ['puts the list below the text, each job on one line', 768, 'below'],
    ['puts the company below the period, under the text', 600, 'below wrap'],
    ['stacks period, job and company', 375, 'stack'],
    ['stacks period, job and company', 320, 'stack'],
  ] as const;
  for (const language of ['en', 'pt-BR'] as const) {
    for (const [what, width, kind] of layouts) {
      it(`${what} at ${width} px in ${language}, nothing overflowing`, async () => {
        spyOnProperty(LanguageService.prototype, 'current').and.returnValue(
          language,
        );
        const page = await render();

        const found = inWidth(page, width, () => placesIn(page));

        const stack = kind === 'stack';
        const wraps = kind.endsWith('wrap') || stack;
        expect(found.overflow).toBe(0);
        expect(found.listBelow).toBe(kind !== 'no' && kind !== 'wrap');
        expect(found.jobs.length).toBe(6);
        for (const job of found.jobs) {
          expect(job.jobBelow).toBe(stack);
          expect(job.companyBelow).toBe(wraps);
          expect(job.companyAtStart).toBe(wraps);
        }
      });
    }
  }
});
