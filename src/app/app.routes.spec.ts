// Criterion 3 of the `direct-links` Brief, as far as the application goes:
// every address that gets a file opens its own page. That a static host
// serves those files is not testable here.
import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, provideRouter, Router } from '@angular/router';

import { routes } from './app.routes';
import { PORTFOLIO } from './core/content/portfolio';
import { listPageAddresses } from './core/utils/list-page-addresses/list-page-addresses';

const PROJECT_PREFIX = '/portfolio/portfolio-item/';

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

        const isProject = address.startsWith(PROJECT_PREFIX);
        expect(page.routeConfig?.path)
          .withContext(address + suffix)
          .toBe(
            isProject ? 'portfolio/portfolio-item/:route' : address.slice(1),
          );
        expect(page.paramMap.get('route'))
          .withContext(address + suffix)
          .toBe(isProject ? address.slice(PROJECT_PREFIX.length) : null);
      }
    });
  }

  it('has no page at the project address without a project', async () => {
    await expectAsync(
      router.navigateByUrl('/portfolio/portfolio-item'),
    ).toBeRejectedWithError(/NG04002/);
  });
});
