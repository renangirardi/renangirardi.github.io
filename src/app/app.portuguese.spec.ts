// The `portuguese-addresses` Brief, criteria 1 and 2: the whole app with its
// real pages, on the site's own routes.
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { AppComponent } from './app.component';
import { routes } from './app.routes';
import { PORTFOLIO } from './core/content/portfolio';
import { ContactComponent } from './features/pages/contact/contact.component';

// What the whole app changes outside itself, put back after each test.
function restoreDocument(): void {
  let language: string;
  let title: string;
  beforeEach(() => {
    language = document.documentElement.lang;
    title = document.title;
  });
  afterEach(() => {
    document.documentElement.lang = language;
    document.title = title;
  });
}

// Texts and links of the pages as visitors see them.
describe('The whole site under /pt', () => {
  let fixture: ComponentFixture<AppComponent>;
  let router: Router;
  let app: HTMLElement;

  restoreDocument();

  beforeEach(() => {
    // Keeps the banner's repeating timer and the LinkedIn script away.
    spyOn(window, 'setInterval');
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

  function internalLinks(): string[] {
    return Array.from(app.querySelectorAll('a[href]'))
      .map((link) => link.getAttribute('href')!)
      .filter((href) => href.startsWith('/'));
  }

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

    it(`shows at ${portuguese} the texts of ${english}, marked as English`, async () => {
      await open(english);
      const expected = app.textContent;

      await open('/pt/about');
      await open(portuguese);

      expect(app.textContent).toBe(expected);
      // The element that holds every text of the site.
      expect(app.getAttribute('lang')).toBe('en');
      expect(app.querySelector('[lang]:not([lang="en"])')).toBeNull();
    });

    it(`has no link at ${portuguese} that leaves Portuguese`, async () => {
      await open(portuguese);

      const links = internalLinks();
      // The logo, three desktop links and four mobile links at least.
      expect(links.length).toBeGreaterThanOrEqual(8);
      expect(links.filter((href) => !/^\/pt(\/|$)/.test(href))).toEqual([]);
    });
  }

  const headerLinks = [
    '/pt',
    '/pt/about',
    '/pt/resume',
    '/pt/projects',
    '/pt/about',
    '/pt/resume',
    '/pt/projects',
    '/pt/contact',
  ];

  it('points the logo, the desktop menu and the mobile menu to /pt', async () => {
    await open('/pt/about');

    const links = Array.from(app.querySelectorAll('app-header a'), (link) =>
      link.getAttribute('href'),
    );
    expect(links).toEqual(headerLinks);
  });

  // Page, then every button on it in the order shown, with where each leads.
  const header = ['Contact', '/pt/contact'];
  const pages: Record<string, string[][]> = {
    '/pt': [
      header,
      ['View my portfolio', '/pt/projects'],
      ['Learn more about me', '/pt/about'],
      ['View the whole experience', '/pt/resume'],
      ['View all education', '/pt/resume'],
    ],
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
