// The `portuguese-addresses` Brief, criteria 1 and 2: <html lang> follows the
// address, and nothing else does.
import { PlatformLocation } from '@angular/common';
import { MockPlatformLocation } from '@angular/common/testing';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NavigationEnd, provideRouter, Router } from '@angular/router';
import { filter, firstValueFrom } from 'rxjs';

import { AppComponent } from './app.component';
import { routes } from './app.routes';

@Component({ template: '' })
class BlankPage {}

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

describe('Document language of the whole app', () => {
  let browser: MockPlatformLocation;
  let router: Router;

  restoreDocument();

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        // Empty pages: only the address and the language matter here.
        provideRouter(
          routes
            .filter((route) => route.redirectTo === undefined)
            .map(({ path }) => ({ path, component: BlankPage })),
        ),
        { provide: PlatformLocation, useClass: MockPlatformLocation },
      ],
    });
    browser = TestBed.inject(PlatformLocation) as MockPlatformLocation;
    router = TestBed.inject(Router);
    // Neither value is right, so that a language left unwritten shows.
    document.documentElement.lang = 'xx';
  });

  function navigationEnd(): Promise<unknown> {
    return firstValueFrom(
      router.events.pipe(filter((event) => event instanceof NavigationEnd)),
    );
  }

  // As a visitor opens a link: the app starts on the address.
  async function visit(address: string): Promise<void> {
    browser.pushState(null, '', address);
    TestBed.createComponent(AppComponent);
    const arrived = navigationEnd();
    router.initialNavigation();
    await arrived;
  }

  const opened = [
    ['/', 'en'],
    ['/about', 'en'],
    ['/projects/this-site', 'en'],
    ['/pt', 'pt-BR'],
    ['/pt/', 'pt-BR'],
    ['/pt/about/', 'pt-BR'],
    ['/pt/projects/this-site', 'pt-BR'],
    ['/about?lang=pt', 'en'],
    ['/pt/about?lang=en', 'pt-BR'],
    ['/pt?lang=', 'pt-BR'],
    ['/about?x=1&x=2#pt', 'en'],
    ['/#pt', 'en'],
    ['/?pt', 'en'],
    ['/pt/about#en', 'pt-BR'],
  ];
  for (const [address, language] of opened) {
    it(`says ${language} when ${address} is opened`, async () => {
      await visit(address);

      expect(document.documentElement.lang).toBe(language);
    });
  }

  it('keeps the query string and fragment of a Portuguese address', async () => {
    await visit('/pt/about?lang=en&lang=&x=1#top');

    expect(browser.pathname + browser.search + browser.hash).toBe(
      '/pt/about?lang=en&lang=&x=1#top',
    );
  });

  it('follows the address from page to page without a reload', async () => {
    await visit('/about');

    for (const [address, language] of [
      ['/pt/about', 'pt-BR'],
      ['/pt/resume', 'pt-BR'],
      ['/resume', 'en'],
      ['/pt', 'pt-BR'],
      ['/', 'en'],
    ]) {
      await router.navigateByUrl(address);

      expect(document.documentElement.lang).withContext(address).toBe(language);
    }
  });

  const backs = [
    ['/about', '/pt/about', 'en'],
    ['/pt', '/resume', 'pt-BR'],
  ];
  for (const [first, second, language] of backs) {
    it(`says ${language} again after Back from ${second} to ${first}`, async () => {
      await visit(first);
      await router.navigateByUrl(second);
      const returned = navigationEnd();

      browser.back();
      await returned;

      expect(router.url).toBe(first);
      expect(document.documentElement.lang).toBe(language);
    });
  }

  const preferences = [
    ['pt-BR', '/about', 'en'],
    ['en-US', '/pt/about', 'pt-BR'],
    ['pt-BR', '/', 'en'],
  ];
  for (const [preferred, address, language] of preferences) {
    it(`stays on ${address} in a browser set to ${preferred}`, async () => {
      spyOnProperty(navigator, 'language').and.returnValue(preferred);
      spyOnProperty(navigator, 'languages').and.returnValue([preferred]);

      await visit(address);

      expect(router.url).toBe(address);
      expect(document.documentElement.lang).toBe(language);
    });
  }
});
