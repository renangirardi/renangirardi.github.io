// The application started as `main.ts` starts it, with `appConfig`, at an
// address of a simulated browser. Unlike `mountApp`, the router's scrolling
// runs, as it only does in a bootstrapped application.
import { APP_BASE_HREF, PlatformLocation } from '@angular/common';
import { MockPlatformLocation } from '@angular/common/testing';
import {
  ApplicationRef,
  ErrorHandler,
  mergeApplicationConfig,
} from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { NavigationError, Router, Scroll } from '@angular/router';
import { filter, firstValueFrom } from 'rxjs';

import { AppComponent } from '../app/app.component';
import { appConfig } from '../app/app.config';
import {
  block,
  nextFrames,
  waitFor,
  withoutScrollAnchoring,
} from './scrolled-page';

interface StartedApp {
  router: Router;
  browser: MockPlatformLocation;
  app: HTMLElement;
  open(address: string, before?: string): Promise<void>;
  element<T extends HTMLElement = HTMLElement>(selector: string): T;
  address(): string;
  arrive(address: string): Promise<void>;
}

// With `before` as the entry of the history that Back returns to.
function browserAt(address: string, before?: string): MockPlatformLocation {
  const browser = new MockPlatformLocation({ appBaseHref: '/' });
  if (before) browser.pushState(null, '', before);
  browser.pushState(null, '', address);
  return browser;
}

function bootstrapAt(browser: MockPlatformLocation): Promise<ApplicationRef> {
  return bootstrapApplication(
    AppComponent,
    mergeApplicationConfig(appConfig, {
      providers: [
        { provide: PlatformLocation, useValue: browser },
        { provide: APP_BASE_HREF, useValue: '/' },
        // An address the router rejects, such as `/nope(a:b)`, is expected here.
        { provide: ErrorHandler, useValue: { handleError: () => undefined } },
      ],
    }),
  );
}

// The end of the first navigation: the router's scroll, or its failure, as at
// `/nope(a:b)`.
function firstScroll(router: Router): Promise<unknown> {
  return firstValueFrom(
    router.events.pipe(
      filter((e) => e instanceof Scroll || e instanceof NavigationError),
    ),
  );
}

/**
 * Call inside a `describe`, with `restoreDocument`. `open` starts the
 * application, once in each test, under 3000 px of content: the footer starts
 * out of view.
 */
export function startApp() {
  let application: ApplicationRef | undefined;
  let restore: () => void;
  let above: HTMLElement;
  let host: HTMLElement;

  const started = {} as StartedApp;

  beforeEach(() => {
    restore = withoutScrollAnchoring();
    above = document.body.appendChild(block(3000));
    host = document.body.appendChild(document.createElement('app-root'));
    started.app = host;
  });

  afterEach(() => {
    application?.destroy();
    application = undefined;
    host.remove();
    above.remove();
    restore();
  });

  started.open = async (address, before) => {
    const browser = browserAt(address, before);
    application = await bootstrapAt(browser);
    started.browser = browser;
    started.router = application.injector.get(Router);
    await firstScroll(started.router);
    await application.whenStable();
    await nextFrames();
  };

  started.element = <T extends HTMLElement>(selector: string) => {
    const found = host.querySelector<T>(selector);
    if (!found) throw new Error(`Nothing matches ${selector}`);
    return found;
  };

  started.address = () =>
    started.browser.pathname + started.browser.search + started.browser.hash;

  started.arrive = async (address) => {
    await waitFor(
      () =>
        started.address() === address && !started.router.currentNavigation(),
      `arriving at ${address}, still at ${started.address()}`,
    );
    await application!.whenStable();
    await nextFrames();
  };

  return started;
}
