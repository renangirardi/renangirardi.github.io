// Criterion 2 of the `bilingual-texts` Brief: the link to the other language.
import { TestBed } from '@angular/core/testing';
import { NavigationEnd } from '@angular/router';
import { filter, firstValueFrom } from 'rxjs';

import { PORTFOLIO } from './core/content/portfolio';
import { PortfolioService } from './core/services/portfolio.service';
import { mountApp } from '../testing/mount-app';
import { restoreDocument } from '../testing/restore-document';

describe('The language link', () => {
  restoreDocument();
  const site = mountApp();

  // Desktop first, then mobile.
  function languageLinks(): HTMLAnchorElement[] {
    return ['.header__contact-link > a', '.mobile-menu a[lang]'].map(
      (selector) => {
        const found = site.app.querySelectorAll<HTMLAnchorElement>(selector);
        expect(found.length).withContext(selector).toBe(1);
        return found[0];
      },
    );
  }

  function expectLanguageLinks(text: string, destination: string): void {
    for (const link of languageLinks()) {
      expect(link.textContent!.trim()).toBe(text);
      expect(link.getAttribute('href')).toBe(destination);
      expect(link.getAttribute('lang')).toBe(
        text === 'English' ? 'en' : 'pt-BR',
      );
    }
  }

  const projects = [...PORTFOLIO.map(({ route }) => route), 'nope'];
  // Address, link text, where it leads: the Brief's table, and every page.
  const rows = [
    ['/', 'Português', '/pt'],
    ['/pt', 'English', '/'],
    ['/about', 'Português', '/pt/about'],
    ['/pt/about', 'English', '/about'],
    ['/resume', 'Português', '/pt/resume'],
    ['/pt/resume', 'English', '/resume'],
    ['/projects', 'Português', '/pt/projects'],
    ['/pt/projects', 'English', '/projects'],
    ['/contact', 'Português', '/pt/contact'],
    ['/pt/contact', 'English', '/contact'],
    ...projects.flatMap((name) => [
      [`/projects/${name}`, 'Português', `/pt/projects/${name}`],
      [`/pt/projects/${name}`, 'English', `/projects/${name}`],
    ]),
    ['/about?x=1&x=2#top', 'Português', '/pt/about?x=1&x=2#top'],
    ['/pt?x=1#top', 'English', '/?x=1#top'],
    ['/?lang=pt-BR', 'Português', '/pt?lang=pt-BR'],
    ['/pt/about?lang=en', 'English', '/about?lang=en'],
    ['/about?lang=', 'Português', '/pt/about?lang='],
    ['/pt/resume#unknown', 'English', '/resume#unknown'],
  ];
  for (const [address, text, destination] of rows) {
    it(`reads "${text}" on ${address} and leads to ${destination}`, async () => {
      if (address.endsWith('/nope')) {
        // The project page fails to draw once it learns that there is no
        // such project, as it did before this feature. Keep the answer out.
        spyOn(
          TestBed.inject(PortfolioService),
          'getPortfolioItemByRoute',
        ).and.returnValue(new Promise<never>(() => undefined));
      }
      await site.open(address);

      expectLanguageLinks(text, destination);
      // The query string and fragment do not change the language.
      expect(document.documentElement.lang).toBe(
        text === 'English' ? 'pt-BR' : 'en',
      );
    });
  }

  it('follows navigation from page to page', async () => {
    await site.open('/about?x=1');
    expectLanguageLinks('Português', '/pt/about?x=1');

    await site.open('/pt/resume#top');
    expectLanguageLinks('English', '/resume#top');

    await site.open('/pt/resume#end');
    expectLanguageLinks('English', '/resume#end');

    await site.open('/contact');
    expectLanguageLinks('Português', '/pt/contact');
  });

  it('leads to the Portuguese page of an old address, after the forward', async () => {
    await site.open('/cv');

    expectLanguageLinks('Português', '/pt/resume');
  });

  it('leads from the address the browser still shows after an unknown one', async () => {
    await site.open('/about');

    await expectAsync(site.router.navigateByUrl('/nope')).toBeRejected();
    await site.settle();

    expect(site.location.path()).toBe('/about');
    expectLanguageLinks('Português', '/pt/about');
  });

  it('stays on this site at an address that names another', async () => {
    await site.open('/about');

    site.location.go('/pt//example.com');
    await site.settle();

    expectLanguageLinks('English', '/example.com');
  });

  // A link the router handles cancels the click; an ordinary one lets the
  // browser load the page. The listener below then cancels it, so the test
  // page stays.
  for (const [name, index] of [
    ['desktop', 0],
    ['mobile', 1],
  ] as const) {
    for (const address of ['/about', '/pt/about']) {
      it(`is an ordinary link that reloads, in the ${name} menu at ${address}`, async () => {
        await site.open(address);
        const link = languageLinks()[index];
        let handledByTheApplication: boolean | undefined;
        const stop = (event: Event) => {
          handledByTheApplication = event.defaultPrevented;
          event.preventDefault();
        };
        window.addEventListener('click', stop);

        try {
          link.click();
          await site.settle();
        } finally {
          window.removeEventListener('click', stop);
        }

        expect(handledByTheApplication).toBeFalse();
        expect(site.router.url).toBe(address);
        expect(link.getAttribute('target')).toBeNull();
      });
    }
  }

  it('leads back to the previous language page after the Back button', async () => {
    site.router.initialNavigation();
    await site.open('/about');
    await site.open('/pt/resume');

    const returned = firstValueFrom(
      site.router.events.pipe(filter((e) => e instanceof NavigationEnd)),
    );
    site.location.back();
    await returned;
    await site.settle();

    expectLanguageLinks('Português', '/pt/about');
  });
});
