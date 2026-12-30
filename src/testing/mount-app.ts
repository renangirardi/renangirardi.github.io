// The whole app with its real pages, on the site's own routes. Call inside a
// `describe`, with `restoreDocument`.
import { Location } from '@angular/common';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { AppComponent } from '../app/app.component';
import { routes } from '../app/app.routes';
import { ContactComponent } from '../app/features/pages/contact/contact.component';

export function mountApp() {
  let fixture: ComponentFixture<AppComponent>;
  const mounted = {} as {
    router: Router;
    location: Location;
    app: HTMLElement;
    settle(): Promise<void>;
    open(address: string): Promise<void>;
    textNodes(selector: string): Text[];
    textsOf(selector: string): string[];
  };

  beforeEach(() => {
    // Keeps the banner's repeating timer and the LinkedIn script away.
    spyOn(window, 'setInterval');
    spyOn(ContactComponent.prototype, 'loadLinkedInScript');
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    mounted.router = TestBed.inject(Router);
    mounted.location = TestBed.inject(Location);
    fixture = TestBed.createComponent(AppComponent);
    mounted.app = fixture.nativeElement;
  });

  mounted.settle = async () => {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  };

  mounted.open = async (address) => {
    await mounted.router.navigateByUrl(address);
    await mounted.settle();
  };

  mounted.textNodes = (selector) => {
    const walker = document.createTreeWalker(
      mounted.app.querySelector(selector)!,
      NodeFilter.SHOW_TEXT,
    );
    const found: Text[] = [];
    while (walker.nextNode()) {
      const node = walker.currentNode as Text;
      if (node.data.trim()) found.push(node);
    }
    return found;
  };

  mounted.textsOf = (selector) =>
    mounted.textNodes(selector).map((node) => node.data.trim());

  return mounted;
}
