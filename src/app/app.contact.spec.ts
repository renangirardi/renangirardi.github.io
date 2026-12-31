// Criterion 2 of the `contact-footer` Brief: "Contact" in the header.
import { PORTFOLIO } from './core/content/portfolio';
import { restoreDocument } from '../testing/restore-document';
import { startApp } from '../testing/start-app';
import { footerInView, nextFrames, waitFor } from '../testing/scrolled-page';

const CONTACT = '.nav a[href$="#contact"]';

describe('"Contact" in the header', () => {
  restoreDocument();
  const site = startApp();

  const link = (selector: string) => site.element<HTMLAnchorElement>(selector);

  // Clicks as a visitor does, and reports whether the browser was left to
  // follow the link, which would reload the page. It never does here.
  function click(
    element: HTMLElement,
    keys: MouseEventInit = {},
  ): { reloads: boolean } {
    const result = { reloads: false };
    const stop = (event: Event) => {
      result.reloads = !event.defaultPrevented;
      event.preventDefault();
    };
    window.addEventListener('click', stop);
    try {
      element.dispatchEvent(
        new MouseEvent('click', { bubbles: true, cancelable: true, ...keys }),
      );
    } finally {
      window.removeEventListener('click', stop);
    }
    return result;
  }

  const project = PORTFOLIO[0].route;
  const pages = [
    ['/nope', '/nope#contact', '/pt/nope#contact'],
    ['/pt/nope', '/pt/nope#contact', '/nope#contact'],
    ['/', '/#contact', '/pt#contact'],
    ['/about?x=1', '/about?x=1#contact', '/pt/about?x=1#contact'],
    ['/resume', '/resume#contact', '/pt/resume#contact'],
    ['/projects', '/projects#contact', '/pt/projects#contact'],
    [
      `/projects/${project}`,
      `/projects/${project}#contact`,
      `/pt/projects/${project}#contact`,
    ],
    ['/pt?x=1', '/pt?x=1#contact', '/?x=1#contact'],
    ['/pt/about', '/pt/about#contact', '/about#contact'],
    ['/pt/resume', '/pt/resume#contact', '/resume#contact'],
    ['/pt/projects', '/pt/projects#contact', '/projects#contact'],
    [
      `/pt/projects/${project}`,
      `/pt/projects/${project}#contact`,
      `/projects/${project}#contact`,
    ],
  ];
  for (const [address, expected, inOtherLanguage] of pages) {
    it(`shows the footer of ${address} from the menu, on the same page`, async () => {
      await site.open(address);
      const page = site.element('router-outlet + *');
      expect(footerInView()).toBeFalse();
      expect(link(CONTACT).getAttribute('href')).toBe(expected);

      const { reloads } = click(link(CONTACT));
      await site.arrive(expected);

      expect(reloads).toBeFalse();
      expect(footerInView()).toBeTrue();
      expect(document.activeElement?.id).toBe('contact');
      expect(site.element('router-outlet + *')).toBe(page);
      expect(link('a.nav__language').getAttribute('href')).toBe(
        inOtherLanguage,
      );
    });
  }

  it('shows the footer again at once on a second click', async () => {
    await site.open('/about');
    click(link(CONTACT));
    await site.arrive('/about#contact');
    window.scrollTo(0, 0);
    await nextFrames();
    const entries = site.browser['urlChanges'].length;

    click(link(CONTACT));

    expect(footerInView()).toBeTrue();
    expect(site.browser['urlChanges'].length).toBe(entries);
  });

  it('returns to the address without #contact with one Back, after the click', async () => {
    await site.open('/about?x=1');
    click(link(CONTACT));
    await site.arrive('/about?x=1#contact');

    site.browser.back();

    await site.arrive('/about?x=1');
  });

  it('puts the focus right before the LinkedIn link, in a footer that is no Tab stop', async () => {
    await site.open('/about');

    click(link(CONTACT));
    await site.arrive('/about#contact');

    const footer = site.element('footer');
    expect(document.activeElement).toBe(footer);
    expect(footer.getAttribute('tabindex')).toBe('-1');
    const first = footer.querySelector<HTMLAnchorElement>(
      'a[href], button, input, [tabindex]',
    )!;
    expect(first.href).toContain('linkedin.com/in/');
  });

  it('shows no outline around the footer that has the focus', async () => {
    await site.open('/about');
    const footer = site.element('footer');

    footer.focus({ focusVisible: true } as FocusOptions);

    expect(getComputedStyle(footer).outlineStyle).toBe('none');
  });

  it('is one Tab stop in the header', async () => {
    await site.open('/about');

    const stops = site.app.querySelectorAll(
      '.nav li:nth-child(4) :is(a, button)',
    );

    expect(Array.from(stops)).toEqual([link(CONTACT)]);
    expect(stops[0].querySelector('a, button, [tabindex]')).toBeNull();
  });

  for (const key of ['ctrlKey', 'metaKey', 'shiftKey', 'altKey'] as const) {
    it(`leaves a click with ${key} to the browser`, async () => {
      await site.open('/about');

      const { reloads } = click(link(CONTACT), { [key]: true });
      await nextFrames();

      expect(reloads).toBeTrue();
      expect(site.address()).toBe('/about');
      expect(window.scrollY).toBe(0);
    });
  }

  it('leaves the list of certificates open on the Résumé', async () => {
    await site.open('/resume');
    site.element('app-cv-certificates button').click();
    await waitFor(
      () => !!site.app.querySelector('.group--others'),
      'the list open',
    );

    click(link(CONTACT));
    await site.arrive('/resume#contact');

    expect(site.app.querySelector('.group--others')).not.toBeNull();
  });

  it('lets the next page open at its top after the footer was shown', async () => {
    await site.open('/about');
    click(link(CONTACT));
    await site.arrive('/about#contact');

    link('.nav a[href="/projects"]').click();
    await site.arrive('/projects');
    await waitFor(() => window.scrollY === 0, 'the top of the next page');
    await nextFrames();

    expect(window.scrollY).toBe(0);
  });

  it('returns to where the visitor was, not to the footer, on Back to #contact', async () => {
    await site.open('/about');
    click(link(CONTACT));
    await site.arrive('/about#contact');
    window.scrollTo(0, 500);
    await nextFrames();
    link('.nav a[href="/projects"]').click();
    await site.arrive('/projects');

    site.browser.back();
    await site.arrive('/about#contact');
    await waitFor(() => window.scrollY === 500, 'the position restored');
    await nextFrames();

    expect(window.scrollY).toBe(500);
  });

  it('shows the footer at an address the router rejects, drawing no page', async () => {
    await site.open('/nope(a:b)');
    expect(footerInView()).toBeFalse();

    click(link(CONTACT));
    await nextFrames();

    expect(footerInView()).toBeTrue();
    expect(document.activeElement?.id).toBe('contact');
    expect(site.app.querySelector('router-outlet + *')).toBeNull();
  });
});
