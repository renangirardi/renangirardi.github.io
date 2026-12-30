import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { CvSummaryComponent } from './cv-summary.component';
import { FadeInDirective } from '../../../../core/directives/fade-in.directive';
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

  it('should render the "Core Competencies" section', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(
      compiled.querySelector('.cv-summary-container__skills h3')?.textContent,
    ).toContain('Core Competencies');
  });

  it('keeps the fade-in on the skills block, and on nothing else', () => {
    const faded = fixture.debugElement.queryAll(By.directive(FadeInDirective));

    expect(faded.length).toBe(1);
    const block = faded[0].nativeElement as HTMLElement;
    expect(block.classList).toContain('fade-in');
    expect(block.parentElement).toBe(
      fixture.nativeElement.querySelector(':scope > section:nth-child(2)'),
    );
    expect(block.querySelectorAll('app-skill-bar').length).toBe(19);
  });

  it('should render multiple SkillBarComponent instances', () => {
    const skillBars = fixture.debugElement.queryAll(By.css('app-skill-bar'));
    expect(skillBars.length).toBeGreaterThan(0);
  });

  it('should render Technical Skills, Soft Skills and Languages sections', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(
      compiled.querySelector('.cv-summary-container__skills-list')?.textContent,
    ).toContain('Technical Skills');
    expect(
      compiled.querySelector('.cv-summary-container__skills-list')?.textContent,
    ).toContain('Soft Skills');
    expect(
      compiled.querySelector('.cv-summary-container__skills-list')?.textContent,
    ).toContain('Languages');
  });
});

// The `resume-summary` Brief, criteria 1 to 3. Its "Look" table is in the
// `.layout` spec. The texts are written from the Brief, never read from the app.
const ENGLISH = {
  address: '/resume',
  lang: 'en',
  heading: 'Summary',
  paragraph:
    'Senior fullstack engineer working with Angular, React and Node.js. I have worked with the web since 2010, when I started building sites in WordPress as a marketing analyst, and have been at Dell Technologies since 2020.',
};
const PORTUGUESE = {
  address: '/pt/resume',
  lang: 'pt-BR',
  heading: 'Resumo',
  paragraph:
    'Engenheiro fullstack sênior, trabalho com Angular, React e Node.js. Trabalho com web desde 2010, quando comecei a criar sites em WordPress como analista de marketing, e estou na Dell Technologies desde 2020.',
};

// The skills, which stay in English.
const SKILLS = [
  'Core Competencies',
  'Technical Skills',
  'TypeScript',
  'HTML/CSS',
  'JavaScript',
  'Angular',
  'Node.js',
  'React',
  'React Native',
  'Figma',
  'Next.js',
  'MongoDB',
  'Soft Skills',
  'Communication',
  'Teamwork',
  'Problem-solving',
  'Adaptability',
  'Leadership',
  'Empathy',
  'Languages',
  'Portuguese',
  'English',
  'Spanish',
];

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
const SKILLS_SECTION = 'app-cv-summary > section:nth-child(2)';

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

    it(`has one h2, then one p, and no image or control, before the skills at ${address}`, async () => {
      await site.open(address);
      const host = find('app-cv-summary');
      const section = find(SUMMARY);
      const all = Array.from(section.querySelectorAll<HTMLElement>('*'));

      expect(Array.from(host.children, (e) => e.tagName)).toEqual([
        'SECTION',
        'SECTION',
      ]);
      expect(
        Array.from(
          section.querySelectorAll('h1, h2, h3, h4, h5, h6, p'),
          (e) => e.tagName,
        ),
      ).toEqual(['H2', 'P']);
      expect(
        section.querySelectorAll(
          'img, svg, picture, canvas, i, a, button, [role], app-button',
        ).length,
      ).toBe(0);
      expect(all.filter((e) => e.tabIndex >= 0)).toEqual([]);
      expect(
        [section, ...all].filter(
          (e) => getComputedStyle(e).backgroundImage !== 'none',
        ),
      ).toEqual([]);
    });

    it(`keeps the skills' texts at ${address}`, async () => {
      await site.open(address);

      expect(site.textsOf(SKILLS_SECTION)).toEqual(SKILLS);
    });

    it(`has ${lang} around the summary and en around the skills at ${address}`, async () => {
      await site.open(address);

      expect(languagesAround(SUMMARY)).toEqual([lang, lang]);
      expect(find(SUMMARY).getAttribute('lang')).toBe(lang);
      expect(languagesAround(SKILLS_SECTION)).toEqual(SKILLS.map(() => 'en'));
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
      expect(languagesAround(SUMMARY)).toEqual([to.lang, to.lang]);
    });
  }
});
