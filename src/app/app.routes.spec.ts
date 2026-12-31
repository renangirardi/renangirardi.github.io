// Criterion 3 of the `direct-links` Brief, as far as the application goes:
// every address that gets a file opens its own page, and old addresses forward
// to it. That a static host serves those files is not testable here.
import { PlatformLocation } from '@angular/common';
import { MockPlatformLocation } from '@angular/common/testing';
import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  NavigationEnd,
  provideRouter,
  Router,
} from '@angular/router';
import { filter, firstValueFrom } from 'rxjs';

import { routes } from './app.routes';
import { PORTFOLIO } from './core/content/portfolio';
import { listPageAddresses } from './core/utils/list-page-addresses/list-page-addresses';
import { AboutMeComponent } from './features/pages/about-me/about-me.component';
import { CvComponent } from './features/pages/cv/cv.component';
import { PortfolioComponent } from './features/pages/portfolio/portfolio.component';

// Either language; the first group is what comes before the project.
const PROJECT_ADDRESS = /^\/((?:pt\/)?projects\/)(.+)$/;

// Old address to the new one it forwards to.
const FORWARDS: Record<string, string> = {
  '/about-me': '/about',
  '/cv': '/resume',
  '/portfolio': '/projects',
  '/portfolio/portfolio-item/personal-website': '/projects/this-site',
  '/portfolio/portfolio-item/pantry-planner-mobile': '/projects/pantry-planner',
  '/contact': '/',
};

// The old contact page forwards to the footer, whatever fragment it had.
function forwarded(from: string, to: string, suffix: string): string {
  if (from !== '/contact') return to + suffix;
  return `${to}${suffix.split('#')[0]}#contact`;
}

describe('Pages open directly', () => {
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    router = TestBed.inject(Router);
  });

  async function open(url: string): Promise<ActivatedRouteSnapshot> {
    await router.navigateByUrl(url);
    return router.routerState.snapshot.root.firstChild!;
  }

  const suffixes = {
    'as it is': '',
    'with a query string': '?a=1',
    'with a fragment': '#a',
  };
  for (const [kind, suffix] of Object.entries(suffixes)) {
    it(`opens the page of every address that gets a file, ${kind}`, async () => {
      const addresses = listPageAddresses(
        routes,
        PORTFOLIO.map((project) => project.route),
      );

      for (const address of addresses) {
        const page = await open(address + suffix);

        const target = FORWARDS[address] ?? address;
        expect(router.url)
          .withContext(address + suffix)
          .toBe(forwarded(address, target, suffix));
        const [, parent, project] = PROJECT_ADDRESS.exec(target) ?? [];
        expect(page.routeConfig?.path)
          .withContext(address + suffix)
          .toBe(project ? `${parent}:route` : target.slice(1));
        expect(page.paramMap.get('route'))
          .withContext(address + suffix)
          .toBe(project ?? null);
      }
    });
  }

  it('shows the not-found page at the project address without a project', async () => {
    const page = await open('/portfolio/portfolio-item');

    expect(router.url).toBe('/portfolio/portfolio-item');
    expect(page.routeConfig?.path).toBe('**');
  });
});

// Criterion 2 of the `direct-links` Brief, on the site's own routes and
// projects. A route or project that cannot be listed makes these throw.
describe('No forgotten page', () => {
  let addresses: string[];

  beforeEach(() => {
    addresses = listPageAddresses(
      routes,
      PORTFOLIO.map((project) => project.route),
    );
  });

  function expectListed(address: string): void {
    expect(addresses)
      .withContext(`no file would be written for ${address}`)
      .toContain(address);
  }

  it('lists the three inner pages of the site', () => {
    ['/about', '/resume', '/projects'].forEach(expectListed);
  });

  it('lists every old address', () => {
    Object.keys(FORWARDS).forEach(expectListed);
  });

  it('lists every page of the route table that has a fixed address', () => {
    routes
      .map((route) => route.path!)
      .filter((path) => path !== '' && path !== '**' && !path.includes(':'))
      .forEach((path) => expectListed(`/${path}`));
  });

  it('lists every project of the portfolio', () => {
    expect(PORTFOLIO.length).toBeGreaterThan(0);
    PORTFOLIO.forEach((project) => expectListed(`/projects/${project.route}`));
  });

  it('lists nothing for the project page without a project', () => {
    expect(addresses).not.toContain('/portfolio/portfolio-item');
  });
});

// Criterion 1 of the `new-addresses` Brief. Where each link leads is tested
// next to the component that holds it.
describe('Each new address shows the page its old address showed', () => {
  const pages = [
    ['/about', AboutMeComponent, 'Renan Girardi - About'],
    ['/resume', CvComponent, 'Renan Girardi - Curriculum vitæ'],
    ['/projects', PortfolioComponent, 'Renan Girardi - Portfolio'],
  ] as const;
  const projects = [
    ['/projects/this-site', 'Personal Website'],
    ['/projects/pantry-planner', 'Pantry Planner Mobile'],
  ];
  let router: Router;
  let titleBefore: string;

  beforeEach(() => {
    titleBefore = document.title;
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    router = TestBed.inject(Router);
  });

  afterEach(() => {
    document.title = titleBefore;
  });

  for (const [address, component, title] of pages) {
    it(`opens ${address} with its page and tab title`, async () => {
      await router.navigateByUrl(address);

      const page = router.routerState.snapshot.root.firstChild!;
      expect(page.component).toBe(component);
      expect(document.title).toBe(title);
    });
  }

  // Project pages set no tab title of their own, before as now.
  for (const [address, project] of projects) {
    it(`opens ${address} with ${project} and leaves the tab title`, async () => {
      document.title = 'Title before';

      await router.navigateByUrl(address);

      const route =
        router.routerState.snapshot.root.firstChild!.paramMap.get('route');
      expect(PORTFOLIO.find((item) => item.route === route)?.title).toBe(
        project,
      );
      expect(document.title).toBe('Title before');
    });
  }
});

// Criterion 2 of the `new-addresses` Brief. The application starts on an old
// address, as when a visitor opens it, with Home as the entry before it.
describe('Old addresses forward to the new ones', () => {
  let router: Router;
  let browser: MockPlatformLocation;
  let titleBefore: string;

  beforeEach(() => {
    titleBefore = document.title;
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        { provide: PlatformLocation, useClass: MockPlatformLocation },
      ],
    });
    router = TestBed.inject(Router);
    browser = TestBed.inject(PlatformLocation) as MockPlatformLocation;
  });

  afterEach(() => {
    document.title = titleBefore;
  });

  function navigationEnd(): Promise<unknown> {
    return firstValueFrom(
      router.events.pipe(filter((event) => event instanceof NavigationEnd)),
    );
  }

  async function visitFromHome(address: string): Promise<void> {
    browser.pushState(null, '', '/');
    browser.pushState(null, '', address);
    const arrived = navigationEnd();
    router.initialNavigation();
    await arrived;
  }

  function addressBar(): string {
    return browser.pathname + browser.search + browser.hash;
  }

  for (const [from, to] of Object.entries(FORWARDS)) {
    for (const slash of ['', '/']) {
      for (const suffix of ['', '?a=1&a=2#b']) {
        const opened = from + slash + suffix;

        const end = forwarded(from, to, suffix);

        it(`ends at ${end} when ${opened} is opened`, async () => {
          await visitFromHome(opened);

          expect(addressBar()).toBe(end);
        });
      }
    }

    it(`returns to Home with one Back after opening ${from}`, async () => {
      await visitFromHome(from);
      const returned = navigationEnd();

      browser.back();
      await returned;

      expect(addressBar()).toBe('/');
    });
  }

  it('has a tested row for every forward of the site', () => {
    const forwards = routes
      .filter((route) => route.redirectTo !== undefined)
      .map((route) => `/${route.path}`);

    expect(forwards).toEqual(Object.keys(FORWARDS));
  });

  it('forwards only to pages and projects that exist', () => {
    const pages = listPageAddresses(
      routes.filter((route) => route.redirectTo === undefined),
      PORTFOLIO.map((project) => project.route),
    );

    // Home needs no file of its own, so it is not listed.
    Object.values(FORWARDS).forEach((target) =>
      expect([...pages, '/']).toContain(target),
    );
  });

  it('does not forward an unknown project under the old address', async () => {
    await router.navigateByUrl('/portfolio/portfolio-item/nope');

    expect(router.url).toBe('/portfolio/portfolio-item/nope');
    const page = router.routerState.snapshot.root.firstChild!;
    expect(page.routeConfig?.path).toBe('**');
  });

  // An old project name was never an address under the new parent.
  for (const name of ['nope', 'personal-website', 'pantry-planner-mobile']) {
    it(`treats /projects/${name} as an unknown project`, async () => {
      await router.navigateByUrl(`/projects/${name}`);

      expect(router.url).toBe(`/projects/${name}`);
      const page = router.routerState.snapshot.root.firstChild!;
      expect(page.routeConfig?.path).toBe('**');
      expect(PORTFOLIO.map((project) => project.route)).not.toContain(name);
    });
  }
});
