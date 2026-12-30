// The `portuguese-addresses` Brief, criteria 1 and 2: the whole app with its
// real pages, on the site's own routes.
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { AppComponent } from './app.component';
import { routes } from './app.routes';
import { PORTFOLIO } from './core/content/portfolio';
import { ContactComponent } from './features/pages/contact/contact.component';
import { restoreDocument } from '../testing/restore-document';

// Texts and links of the pages as visitors see them.
describe('The whole site under /pt', () => {
  let fixture: ComponentFixture<AppComponent>;
  let router: Router;
  let app: HTMLElement;

  restoreDocument();

  beforeEach(() => {
    // Keeps the LinkedIn script away.
    spyOn(ContactComponent.prototype, 'loadLinkedInScript');
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(AppComponent);
    app = fixture.nativeElement;
  });

  async function settle(): Promise<void> {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  async function open(address: string): Promise<void> {
    await router.navigateByUrl(address);
    await settle();
  }

  function buttons(): HTMLButtonElement[] {
    return Array.from(
      app.querySelectorAll<HTMLButtonElement>('app-button button'),
    );
  }

  // Only the language links are marked with a language of their own.
  function internalLinks(selector = 'a[href]:not([lang])'): string[] {
    return Array.from(app.querySelectorAll(selector))
      .map((link) => link.getAttribute('href')!)
      .filter((href) => href.startsWith('/'));
  }

  // Everything between the header and the footer.
  function contents(): HTMLElement {
    return app.querySelector('router-outlet')!.parentElement!;
  }

  function textsOf(selector: string): string[] {
    return Array.from(app.querySelectorAll(selector), (element) =>
      element.textContent!.trim(),
    );
  }

  // The parts of Home that are in Portuguese; on English pages, in English.
  const OPENING = 'app-homepage-opening';
  const PROJECTS = 'app-homepage-projects';
  const APPROACH = 'app-homepage-approach';
  const EXPERIENCE = 'app-homepage-experience';

  // The summary, skills, experience, degrees and certificates of the Résumé.
  const RESUME_SUMMARY = 'app-cv-summary > section:first-child';
  const RESUME_SKILLS = 'app-cv-skills';
  const RESUME_EXPERIENCE = 'app-cv-experience';
  const RESUME_EDUCATION = 'app-cv-education';
  const RESUME_CERTIFICATES = 'app-cv-certificates';

  // The text of the contents, without that of the translated parts.
  function textOutsideTranslated(): string {
    const copy = contents().cloneNode(true) as HTMLElement;
    copy.querySelector(OPENING)?.remove();
    copy.querySelector(PROJECTS)?.remove();
    copy.querySelector(APPROACH)?.remove();
    copy.querySelector(EXPERIENCE)?.remove();
    copy.querySelector(RESUME_SUMMARY)?.remove();
    copy.querySelector(RESUME_SKILLS)?.remove();
    copy.querySelector(RESUME_EXPERIENCE)?.remove();
    copy.querySelector(RESUME_EDUCATION)?.remove();
    copy.querySelector(RESUME_CERTIFICATES)?.remove();
    return copy.textContent!;
  }

  const menu = ['Sobre', 'Currículo', 'Projetos'];
  const footerLine = `Copyright © ${new Date().getFullYear()} Renan Girardi. Todos os direitos reservados.`;

  const project = PORTFOLIO[0].route;
  const addresses = [
    '/',
    '/about',
    '/resume',
    '/projects',
    '/contact',
    ...PORTFOLIO.map(({ route }) => `/projects/${route}`),
  ];
  for (const english of addresses) {
    const portuguese = english === '/' ? '/pt' : `/pt${english}`;

    it(`shows at ${portuguese} the contents of ${english}, with the menu and footer in Portuguese`, async () => {
      await open(english);
      const expected = textOutsideTranslated();

      await open('/pt/about');
      await open(portuguese);

      expect(textOutsideTranslated()).toBe(expected);
      expect(textsOf('.nav a')).toEqual(menu);
      expect(textsOf('.header__contact-link button')).toEqual(['Contato']);
      expect(textsOf('.mobile-menu a:not([lang])')).toEqual([
        ...menu,
        'Contato',
      ]);
      expect(textsOf('app-footer p')).toEqual([footerLine]);
      // The page contents are still in English, but for four parts of Home
      // and five sections of the Résumé.
      expect(contents().getAttribute('lang')).toBe('en');
      const marked = Array.from(
        contents().querySelectorAll('[lang]:not([lang="en"])'),
      );
      if (english === '/') {
        const opening = contents().querySelector(`${OPENING} > [lang]`)!;
        const projects = contents().querySelector(`${PROJECTS} > [lang]`)!;
        const approach = contents().querySelector(`${APPROACH} > [lang]`)!;
        const experience = contents().querySelector(`${EXPERIENCE} > [lang]`)!;
        expect(marked).toEqual([opening, projects, approach, experience]);
        expect(opening.getAttribute('lang')).toBe('pt-BR');
        expect(projects.getAttribute('lang')).toBe('pt-BR');
        expect(approach.getAttribute('lang')).toBe('pt-BR');
        expect(experience.getAttribute('lang')).toBe('pt-BR');
        expect(
          textsOf(`${OPENING} h1, ${OPENING} p, ${OPENING} button`),
        ).toEqual([
          'Renan Girardi',
          'Engenheiro fullstack sênior',
          'Crio produtos web e mobile de ponta a ponta, de interfaces em Angular e React a APIs em Node.js. Na Dell Technologies desde 2020, hoje como engenheiro de software sênior.',
          'Ver projetos',
        ]);
      } else if (english === '/resume') {
        const section = contents().querySelector(`${RESUME_EXPERIENCE} > *`)!;
        const summary = contents().querySelector(RESUME_SUMMARY)!;
        const skills = contents().querySelector(`${RESUME_SKILLS} > *`)!;
        const degrees = contents().querySelector(`${RESUME_EDUCATION} > *`)!;
        const certificates = contents().querySelector(
          `${RESUME_CERTIFICATES} > *`,
        )!;
        // Links inside have a language of their own.
        const outermost = marked.filter(
          (element) =>
            !marked.some(
              (other) => other !== element && other.contains(element),
            ),
        );
        expect(outermost).toEqual([
          summary,
          skills,
          section,
          degrees,
          certificates,
        ]);
        expect(summary.getAttribute('lang')).toBe('pt-BR');
        expect(skills.getAttribute('lang')).toBe('pt-BR');
        expect(section.getAttribute('lang')).toBe('pt-BR');
        expect(degrees.getAttribute('lang')).toBe('pt-BR');
        expect(certificates.getAttribute('lang')).toBe('pt-BR');
      } else {
        expect(marked).toEqual([]);
      }
      for (const part of ['app-header', 'app-footer']) {
        const marked = app.querySelector(part)!.closest('[lang]')!;
        expect(marked.getAttribute('lang')).withContext(part).toBe('pt-BR');
      }
      const own = app.querySelectorAll('app-header [lang], app-footer [lang]');
      expect(Array.from(own, (element) => element.textContent)).toEqual([
        'English',
        'English',
      ]);
    });

    it(`has no link at ${portuguese} that leaves Portuguese, but the language link`, async () => {
      await open(portuguese);

      const links = internalLinks();
      // The logo, three desktop links and four mobile links at least.
      expect(links.length).toBeGreaterThanOrEqual(8);
      expect(links.filter((href) => !/^\/pt(\/|$)/.test(href))).toEqual([]);
      expect(internalLinks('a[lang]')).toEqual([english, english]);
    });
  }

  const headerLinks = [
    '/pt',
    '/pt/about',
    '/pt/resume',
    '/pt/projects',
    '/about', // the desktop language link
    '/pt/about',
    '/pt/resume',
    '/pt/projects',
    '/pt/contact',
    '/about', // the mobile language link
  ];

  it('points the logo, the desktop menu and the mobile menu to /pt', async () => {
    await open('/pt/about');

    const links = Array.from(app.querySelectorAll('app-header a'), (link) =>
      link.getAttribute('href'),
    );
    expect(links).toEqual(headerLinks);
  });

  // Page, then every button on it in the order shown, with where each leads.
  const header = ['Contato', '/pt/contact'];
  const pages: Record<string, string[][]> = {
    '/pt': [header, ['Ver projetos', '/pt/projects']],
    '/pt/about': [header, ['Curriculum vitæ', '/pt/resume']],
    '/pt/resume': [header, ['Portfolio', '/pt/projects']],
    '/pt/projects': [header, ['Contact', '/pt/contact']],
    '/pt/contact': [header],
    [`/pt/projects/${project}`]: [header],
  };
  for (const [page, expected] of Object.entries(pages)) {
    it(`has a tested row for every button of ${page}`, async () => {
      await open(page);

      expect(buttons().map((button) => button.textContent?.trim())).toEqual(
        expected.map(([label]) => label),
      );
    });

    expected.forEach(([label, destination], index) => {
      it(`leads from ${page} to ${destination} with "${label}", button ${index + 1}`, async () => {
        await open(page);

        buttons()[index].click();
        await fixture.whenStable();

        expect(router.url).toBe(destination);
      });
    });
  }

  for (const [index, { route, title }] of PORTFOLIO.entries()) {
    it(`leads from the project grid to /pt/projects/${route} with "${title}"`, async () => {
      await open('/pt/projects');

      const projects = app.querySelectorAll<HTMLElement>(
        '.portfolio-item__container',
      );
      projects[index].click();
      await fixture.whenStable();

      expect(router.url).toBe(`/pt/projects/${route}`);
    });
  }

  it('changes the header links with the language of the page', async () => {
    const logo = () =>
      app.querySelector('a.header__link')!.getAttribute('href');
    await open('/pt/about');
    expect(logo()).toBe('/pt');

    await open('/about');
    expect(logo()).toBe('/');

    await open('/pt');
    expect(logo()).toBe('/pt');
  });
});
