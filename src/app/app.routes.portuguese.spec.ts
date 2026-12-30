// The `portuguese-addresses` Brief: criteria 1 and 3 and its edge cases, on the
// site's own route table.
import { PlatformLocation } from '@angular/common';
import { MockPlatformLocation } from '@angular/common/testing';
import { TestBed } from '@angular/core/testing';
import { NavigationEnd, provideRouter, Router } from '@angular/router';
import { filter, firstValueFrom } from 'rxjs';

import { routes } from './app.routes';
import { PORTFOLIO } from './core/content/portfolio';
import {
  listMissingAddresses,
  listPageAddresses,
} from './core/utils/list-page-addresses/list-page-addresses';
import { AboutMeComponent } from './features/pages/about-me/about-me.component';

// Criterion 1 of the `portuguese-addresses` Brief: same page and tab title.
describe('Each Portuguese address shows the page of its English one', () => {
  const pairs = [
    ['/', '/pt'],
    ['/about', '/pt/about'],
    ['/resume', '/pt/resume'],
    ['/projects', '/pt/projects'],
    ['/contact', '/pt/contact'],
    ...PORTFOLIO.map(({ route }) => [
      `/projects/${route}`,
      `/pt/projects/${route}`,
    ]),
  ];
  let router: Router;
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
  });

  afterEach(() => {
    document.title = titleBefore;
  });

  function shown() {
    const page = router.routerState.snapshot.root.firstChild!;
    return {
      component: page.component,
      project: page.paramMap.get('route'),
      title: document.title,
    };
  }

  async function shownAt(address: string) {
    // Project pages set no title, so they must leave this one.
    document.title = 'Title before';
    await router.navigateByUrl(address);
    return shown();
  }

  for (const [english, portuguese] of pairs) {
    it(`shows at ${portuguese} what ${english} shows`, async () => {
      const expected = await shownAt(english);

      expect(await shownAt(portuguese)).toEqual(expected);
      expect(router.url).toBe(portuguese);
    });

    // As a visitor opens it: the browser's location drops the slash before
    // the router reads the address.
    it(`shows the same page when ${portuguese}/ is opened`, async () => {
      const browser = TestBed.inject(PlatformLocation) as MockPlatformLocation;
      browser.pushState(null, '', `${portuguese}/`);
      const arrived = firstValueFrom(
        router.events.pipe(filter((event) => event instanceof NavigationEnd)),
      );
      document.title = 'Title before';
      router.initialNavigation();
      await arrived;
      const opened = shown();
      const openedAt = router.url;

      expect(opened).toEqual(await shownAt(english));
      expect(openedAt).toBe(portuguese);
    });
  }
});

// Criterion 3 of the `portuguese-addresses` Brief. The build makes the same
// check with the same function (scripts/write-page-files.mjs).
describe('No page is forgotten in one language', () => {
  const projects = PORTFOLIO.map((project) => project.route);

  it('has every page of the site in both languages', () => {
    const missing = listMissingAddresses(routes, projects);

    expect(missing)
      .withContext(`no page for ${missing.join(', ')}`)
      .toEqual([]);
  });

  it('gives every project a file in both languages', () => {
    const addresses = listPageAddresses(routes, projects);

    for (const project of projects) {
      expect(addresses).toContain(`/projects/${project}`);
      expect(addresses).toContain(`/pt/projects/${project}`);
    }
  });

  const pages = [
    ['pt', ['/pt']],
    ['', ['/']],
    ['pt/about', ['/pt/about']],
    ['about', ['/about']],
    ['pt/contact', ['/pt/contact']],
    ['pt/projects/:route', projects.map((name) => `/pt/projects/${name}`)],
  ] as const;
  for (const [path, missing] of pages) {
    it(`names ${missing.join(', ')} when the site loses "${path}"`, () => {
      const without = routes.filter((route) => route.path !== path);

      expect(without.length).toBe(routes.length - 1);
      expect(listMissingAddresses(without, projects)).toEqual([...missing]);
    });
  }

  it('names the Portuguese address of a page added in English only', () => {
    const added = [...routes, { path: 'blog', component: AboutMeComponent }];

    expect(listMissingAddresses(added, projects)).toEqual(['/pt/blog']);
  });
});

// Edge cases of the `portuguese-addresses` Brief.
describe('Addresses that look Portuguese', () => {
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

  const unknown = [
    '/ptx',
    '/PT',
    '/PT/about',
    '/pt.html',
    '/pt/about.html',
    '/pt/pt',
    // Old addresses never existed in Portuguese.
    ...routes
      .filter((route) => route.redirectTo !== undefined)
      .map((route) => `/pt/${route.path}`),
  ];
  for (const address of unknown) {
    it(`has no page at ${address}`, async () => {
      await expectAsync(router.navigateByUrl(address)).toBeRejectedWithError(
        /NG04002/,
      );
    });

    it(`writes no file for ${address}`, () => {
      const listed = listPageAddresses(
        routes,
        PORTFOLIO.map((project) => project.route),
      );

      // The English forwards are listed; their look-alikes under /pt are not.
      expect(listed).not.toContain(address);
    });
  }

  // As today, the project page opens and the address stays.
  const projectAddresses = [
    ['/projects/nope', 'projects/:route', 'nope'],
    ['/pt/projects/nope', 'pt/projects/:route', 'nope'],
    ['/projects/pt', 'projects/:route', 'pt'],
  ];
  for (const [address, path, project] of projectAddresses) {
    it(`opens the project page for "${project}" at ${address}`, async () => {
      await router.navigateByUrl(address);

      const page = router.routerState.snapshot.root.firstChild!;
      expect(page.routeConfig?.path).toBe(path);
      expect(page.paramMap.get('route')).toBe(project);
      expect(router.url).toBe(address);
    });
  }
});
