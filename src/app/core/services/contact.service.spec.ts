// How the footer is brought into view and kept there, on a page made of blocks
// whose heights the test decides.
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { ContactService } from './contact.service';
import {
  block,
  footerInView,
  nextFrames,
  withoutScrollAnchoring,
} from '../../../testing/scrolled-page';

@Component({ template: '' })
class Page {}

describe('ContactService', () => {
  let restore: () => void;
  let above: HTMLElement;
  let footer: HTMLElement;
  let service: ContactService;

  beforeEach(() => {
    restore = withoutScrollAnchoring();
    above = document.body.appendChild(block(3000));
    footer = document.body.appendChild(block(200));
    footer.id = 'contact';
    footer.tabIndex = -1;
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: '**', component: Page }])],
    });
    service = TestBed.inject(ContactService);
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    above.remove();
    footer.remove();
    restore();
  });

  async function contentArrivesAbove(): Promise<void> {
    above.style.height = `${above.offsetHeight + 1000}px`;
    await nextFrames();
  }

  it('scrolls to a footer shorter than the window, at the end of the page', async () => {
    await service.open();

    expect(footerInView()).toBeTrue();
  });

  it('shows the top of a footer taller than the window', async () => {
    footer.style.height = `${window.innerHeight + 500}px`;

    await service.open();

    expect(Math.abs(footer.getBoundingClientRect().top)).toBeLessThan(1);
  });

  it('moves the focus to the footer', async () => {
    await service.open();

    expect(document.activeElement).toBe(footer);
  });

  it('keeps the footer in view each time content above it arrives', async () => {
    await service.open();

    for (const arrival of [1, 2]) {
      await contentArrivesAbove();

      expect(footerInView()).withContext(`arrival ${arrival}`).toBeTrue();
    }
  });

  for (const action of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
    it(`leaves the page where it is after a ${action} of the visitor`, async () => {
      await service.open();
      await nextFrames();
      const position = window.scrollY;

      document.body.dispatchEvent(new Event(action, { bubbles: true }));
      await contentArrivesAbove();

      expect(window.scrollY).toBe(position);
      expect(footerInView()).toBeFalse();
    });
  }

  // Dragging the scrollbar moves the page with none of the events above.
  it('does not pull back a page the visitor moved with the scrollbar', async () => {
    await service.open();
    await nextFrames();

    window.scrollTo(0, 100);
    await nextFrames();
    await contentArrivesAbove();

    expect(window.scrollY).toBe(100);
  });

  it('follows the footer again when asked again', async () => {
    await service.open();
    document.body.dispatchEvent(new Event('wheel', { bubbles: true }));
    window.scrollTo(0, 0);

    await service.open();
    await contentArrivesAbove();

    expect(footerInView()).toBeTrue();
  });

  it('stops following when a navigation starts', async () => {
    await service.open();
    await nextFrames();
    const position = window.scrollY;

    await TestBed.inject(Router).navigateByUrl('/elsewhere');
    await contentArrivesAbove();

    expect(window.scrollY).toBe(position);
  });

  it('stops following when the application is destroyed', async () => {
    await service.open();
    await nextFrames();
    const position = window.scrollY;

    TestBed.resetTestingModule();
    await contentArrivesAbove();

    expect(window.scrollY).toBe(position);
  });

  it('leaves the page alone when it has no footer', async () => {
    footer.removeAttribute('id');

    await expectAsync(service.open()).toBeResolved();
    await nextFrames();

    expect(window.scrollY).toBe(0);
  });

  it('brings the footer into view at once, also with smooth scrolling', async () => {
    document.documentElement.style.scrollBehavior = 'smooth';
    try {
      await service.open();
      window.scrollTo({ top: 0, behavior: 'instant' });

      // The address already ends with #contact: nothing to wait for.
      void service.open();

      expect(footerInView()).toBeTrue();
    } finally {
      document.documentElement.style.removeProperty('scroll-behavior');
    }
  });
});
