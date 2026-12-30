// Criterion 2 of the `contact-footer` Brief: "Contact" in the header.
import { PORTFOLIO } from './core/content/portfolio';
import { restoreDocument } from '../testing/restore-document';
import { startApp } from '../testing/start-app';
import { footerInView, nextFrames, waitFor } from '../testing/scrolled-page';

const DESKTOP = '.header__contact';
const MOBILE = '.mobile-menu a[href$="#contact"]';
const MENUS = [
  ['desktop', DESKTOP],
  ['mobile', MOBILE],
] as const;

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
    for (const [menu, selector] of MENUS) {
      it(`shows the footer of ${address} from the ${menu} menu, on the same page`, async () => {
        await site.open(address);
        const page = site.element('router-outlet + *');
        expect(footerInView()).toBeFalse();
        expect(link(selector).getAttribute('href')).toBe(expected);

        const { reloads } = click(link(selector));
        await site.arrive(expected);

        expect(reloads).toBeFalse();
        expect(footerInView()).toBeTrue();
        expect(document.activeElement?.id).toBe('contact');
        expect(site.element('router-outlet + *')).toBe(page);
        expect(link('a.header__language').getAttribute('href')).toBe(
          inOtherLanguage,
        );
      });
    }
  }

  for (const [menu, selector] of MENUS) {
    it(`shows the footer again at once on a second ${menu} click`, async () => {
      await site.open('/about');
      click(link(selector));
      await site.arrive('/about#contact');
      window.scrollTo(0, 0);
      await nextFrames();
      const entries = site.browser['urlChanges'].length;

      click(link(selector));

      expect(footerInView()).toBeTrue();
      expect(site.browser['urlChanges'].length).toBe(entries);
    });

    it(`returns to the address without #contact with one Back, after the ${menu} click`, async () => {
      await site.open('/about?x=1');
      click(link(selector));
      await site.arrive('/about?x=1#contact');

      site.browser.back();

      await site.arrive('/about?x=1');
    });
  }

  it('puts the focus right before the LinkedIn link, in a footer that is no Tab stop', async () => {
    await site.open('/about');

    click(link(DESKTOP));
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

  it('is one Tab stop in the desktop header', async () => {
    await site.open('/about');

    const stops = site.app.querySelectorAll(
      '.header__contact-link :is(a, button):not([lang])',
    );

    expect(Array.from(stops)).toEqual([link(DESKTOP)]);
    expect(stops[0].querySelector('a, button, [tabindex]')).toBeNull();
  });

  it('closes the mobile menu and its overlay, and takes the focus out of it', async () => {
    await site.open('/about');
    site.element('#menu-toggle').click();
    link(MOBILE).focus();
    expect(site.element('.overlay').style.display).toBe('block');

    click(link(MOBILE));
    await site.arrive('/about#contact');

    expect(site.element('.overlay').style.display).toBe('none');
    expect(site.element('.mobile-menu').style.transform).toBe(
      'translateY(-100%)',
    );
    expect(
      site.element('.mobile-menu').contains(document.activeElement),
    ).toBeFalse();
  });

  for (const key of ['ctrlKey', 'metaKey', 'shiftKey', 'altKey'] as const) {
    for (const [menu, selector] of MENUS) {
      it(`leaves a ${menu} click with ${key} to the browser`, async () => {
        await site.open('/about');

        const { reloads } = click(link(selector), { [key]: true });
        await nextFrames();

        expect(reloads).toBeTrue();
        expect(site.address()).toBe('/about');
        expect(window.scrollY).toBe(0);
      });
    }
  }

  it('leaves the list of certificates open on the Résumé', async () => {
    await site.open('/resume');
    site.element('app-cv-certificates button').click();
    await waitFor(
      () => !!site.app.querySelector('.group--others'),
      'the list open',
    );

    click(link(DESKTOP));
    await site.arrive('/resume#contact');

    expect(site.app.querySelector('.group--others')).not.toBeNull();
  });

  it('lets the next page open at its top after the footer was shown', async () => {
    await site.open('/about');
    click(link(DESKTOP));
    await site.arrive('/about#contact');

    link('.nav a[href="/projects"]').click();
    await site.arrive('/projects');
    await waitFor(() => window.scrollY === 0, 'the top of the next page');
    await nextFrames();

    expect(window.scrollY).toBe(0);
  });

  it('returns to where the visitor was, not to the footer, on Back to #contact', async () => {
    await site.open('/about');
    click(link(DESKTOP));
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

  for (const [menu, selector] of MENUS) {
    it(`shows the footer at an unknown address from the ${menu} menu, drawing no page`, async () => {
      await site.open('/nope');
      expect(footerInView()).toBeFalse();

      click(link(selector));
      await nextFrames();

      expect(footerInView()).toBeTrue();
      expect(document.activeElement?.id).toBe('contact');
      expect(site.app.querySelector('router-outlet + *')).toBeNull();
    });
  }
});
