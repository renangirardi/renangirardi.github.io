// Criterion 3 of the `direct-links` Brief, as far as the application goes:
// every address that gets a file opens its own page. That a static host
// serves those files is not testable here.
import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, provideRouter, Router } from '@angular/router';

import { routes } from './app.routes';
import { PORTFOLIO } from './core/content/portfolio';
import { listPageAddresses } from './core/utils/list-page-addresses/list-page-addresses';

const PROJECT_PREFIX = '/projects/';

// Old address to the new one it forwards to.
const FORWARDS: Record<string, string> = {
  '/about-me': '/about',
  '/cv': '/resume',
  '/portfolio': '/projects',
  '/portfolio/portfolio-item/personal-website': '/projects/this-site',
  '/portfolio/portfolio-item/pantry-planner-mobile': '/projects/pantry-planner',
};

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
          .toBe(target + suffix);
        const isProject = target.startsWith(PROJECT_PREFIX);
        expect(page.routeConfig?.path)
          .withContext(address + suffix)
          .toBe(isProject ? 'projects/:route' : target.slice(1));
        expect(page.paramMap.get('route'))
          .withContext(address + suffix)
          .toBe(isProject ? target.slice(PROJECT_PREFIX.length) : null);
      }
    });
  }

  it('has no page at the project address without a project', async () => {
    await expectAsync(
      router.navigateByUrl('/portfolio/portfolio-item'),
    ).toBeRejectedWithError(/NG04002/);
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

  it('lists the four inner pages of the site', () => {
    ['/about', '/resume', '/projects', '/contact'].forEach(expectListed);
    Object.keys(FORWARDS).forEach(expectListed);
  });

  it('lists every page of the route table that has a fixed address', () => {
    routes
      .map((route) => route.path!)
      .filter((path) => path !== '' && !path.includes(':'))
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
