import { DOCUMENT, Location } from '@angular/common';
import { DestroyRef, inject, Injectable } from '@angular/core';
import { Event, NavigationStart, Router, Scroll } from '@angular/router';

import { addressOfPart } from '../utils/page-language/page-language';

const FRAGMENT = 'contact';

// What a visitor does before moving the page, or instead of staying there.
const VISITOR_ACTIONS = ['wheel', 'touchstart', 'pointerdown', 'keydown'];

/**
 * Contact is the footer of every page: `id="contact"`. Brings it into view when
 * asked to, and on any page opened with `#contact`.
 */
@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly router = inject(Router);
  private readonly location = inject(Location);
  private readonly document = inject(DOCUMENT);
  private release: () => void = () => undefined;

  constructor() {
    const events = this.router.events.subscribe((event) => this.follow(event));
    inject(DestroyRef).onDestroy(() => {
      events.unsubscribe();
      this.release();
    });
  }

  /** The page shown, with its query string, at its footer. */
  get address(): string {
    return addressOfPart(this.location.path(), FRAGMENT);
  }

  /** Goes to `address` without drawing the page again. */
  async open(): Promise<void> {
    this.footer()?.focus({ preventScroll: true });
    if (!this.location.path(true).endsWith(`#${FRAGMENT}`)) {
      await this.writeAddress();
    }
    this.show();
  }

  private async writeAddress(): Promise<void> {
    // At an address the router rejects, such as `/nope(a:b)`, it has no page,
    // and going to the address would draw Home: only the address changes.
    if (!this.router.routerState.snapshot.root.firstChild) {
      this.location.go(this.address);
      return;
    }
    await this.router.navigateByUrl(this.address, { scroll: 'manual' });
  }

  // A `Scroll` event has a position when the router goes back to where the
  // visitor was, which is then left alone.
  private follow(event: Event): void {
    if (event instanceof NavigationStart) this.release();
    if (!(event instanceof Scroll) || event.scrollBehavior === 'manual') return;
    // The router's own scrolling hears the event after this does, and scrolls
    // to the top: the footer is shown once it has.
    if (event.anchor === FRAGMENT && !event.position) {
      queueMicrotask(() => this.show());
    }
  }

  private show(): void {
    this.release();
    const footer = this.footer();
    if (footer) this.release = keepInView(footer);
  }

  private footer(): HTMLElement | null {
    return this.document.getElementById(FRAGMENT);
  }
}

/**
 * Scrolls the top of the element to the top of the window, or as far as the page
 * goes, and again whenever the page changes size, so that what arrives late does
 * not move it away. Stops once the visitor acts. Returns how to stop.
 */
function keepInView(element: HTMLElement): () => void {
  const { body, documentElement: page, defaultView } = element.ownerDocument;
  const view = defaultView!;
  let placed = { scroll: 0, height: 0 };
  const place = () => {
    element.scrollIntoView({ behavior: 'instant', block: 'start' });
    placed = { scroll: view.scrollY, height: page.scrollHeight };
  };
  const sizes = new ResizeObserver(place);
  const listening = new AbortController();
  const release = () => {
    sizes.disconnect();
    listening.abort();
  };
  const options = { capture: true, passive: true, signal: listening.signal };
  VISITOR_ACTIONS.forEach((action) =>
    view.addEventListener(action, release, options),
  );
  // The scrollbar gives none of those: the page moved and its size did not.
  const onScroll = () => {
    const moved = Math.abs(view.scrollY - placed.scroll) > 1;
    if (moved && page.scrollHeight === placed.height) release();
  };
  view.addEventListener('scroll', onScroll, options);
  place();
  sizes.observe(body);
  return release;
}
