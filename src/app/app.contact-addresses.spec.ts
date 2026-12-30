// Criterion 3 of the `contact-footer` Brief, and its edge cases about pages
// opened with a fragment.
import { PORTFOLIO } from './core/content/portfolio';
import { restoreDocument } from '../testing/restore-document';
import { startApp } from '../testing/start-app';
import { footerInView, nextFrames, waitFor } from '../testing/scrolled-page';

// A picture 600 px wide and 900 high, so that no file is asked for.
const PICTURE = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="900"/>',
)}`;

describe('Addresses that show the footer', () => {
  restoreDocument();
  const site = startApp();

  // A picture above the footer with no height until it arrives.
  async function pictureArrivesAbove(): Promise<void> {
    const picture = document.createElement('img');
    site.element('router-outlet').before(picture);
    await nextFrames();
    const { height } = document.documentElement.getBoundingClientRect();
    picture.src = PICTURE;
    await picture.decode();
    await nextFrames();
    expect(
      document.documentElement.getBoundingClientRect().height,
    ).toBeGreaterThan(height + 800);
  }

  for (const address of ['/contact', '/contact/']) {
    it(`ends at Home's footer when ${address} opens`, async () => {
      await site.open(address);

      await site.arrive('/#contact');
      await waitFor(footerInView, 'the footer in view');
      expect(site.app.querySelector('app-homepage')).not.toBeNull();
    });
  }

  it('keeps a repeated query, and replaces the fragment, from /contact', async () => {
    await site.open('/contact?a=1&a=2#b');

    await site.arrive('/?a=1&a=2#contact');
    await waitFor(footerInView, 'the footer in view');
  });

  it('returns to the page before /contact with one Back', async () => {
    await site.open('/contact', '/about');
    await site.arrive('/#contact');

    site.browser.back();

    await site.arrive('/about');
  });

  const opened = [
    '/#contact',
    '/pt#contact',
    '/about#contact',
    '/pt/about#contact',
    '/resume#contact',
    '/pt/resume#contact',
    '/projects#contact',
    '/pt/projects#contact',
    `/projects/${PORTFOLIO[0].route}#contact`,
  ];
  for (const address of opened) {
    it(`shows the footer of a page opened at ${address}`, async () => {
      await site.open(address);

      await waitFor(footerInView, 'the footer in view');
    });
  }

  for (const address of ['/about#contact', '/pt/about#contact']) {
    it(`keeps the footer of ${address} in view when a picture above arrives late`, async () => {
      await site.open(address);
      await waitFor(footerInView, 'the footer in view');

      await pictureArrivesAbove();

      expect(footerInView()).toBeTrue();
    });
  }

  it('does not pull back a visitor who scrolls while pictures still arrive', async () => {
    await site.open('/about#contact');
    await waitFor(footerInView, 'the footer in view');
    window.dispatchEvent(new WheelEvent('wheel'));
    window.scrollTo(0, 100);
    await nextFrames();

    await pictureArrivesAbove();

    expect(window.scrollY).toBe(100);
  });

  for (const address of [
    '/about#top',
    '/about#Contact',
    '/about#',
    '/pt/about#contacts',
  ]) {
    it(`opens ${address} at its top, as before`, async () => {
      window.scrollTo(0, 400);

      await site.open(address);
      await waitFor(() => window.scrollY === 0, 'the top of the page');
      await pictureArrivesAbove();

      expect(window.scrollY).toBe(0);
      expect(footerInView()).toBeFalse();
    });
  }
});
