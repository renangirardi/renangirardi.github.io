import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router, RouterModule } from '@angular/router';

import { HeaderComponent } from './header.component';
import { AppComponent } from '../../../app.component';
import { routes } from '../../../app.routes';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderComponent, RouterModule.forRoot([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

@Component({ template: '' })
class BlankPage {}

describe('HeaderComponent links, shown on an inner page', () => {
  const innerPage = '/portfolio/portfolio-item/pantry-planner-mobile';
  let fixture: ComponentFixture<AppComponent>;
  let router: Router;
  let header: HTMLElement;

  // The whole app, so the header sits where visitors see it, on the site's own
  // addresses. The pages are empty: only where a link leads matters here.
  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(
          routes.map(({ path }) => ({ path, component: BlankPage })),
        ),
      ],
    });
    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(AppComponent);
    await router.navigateByUrl(innerPage);
    fixture.detectChanges();
    header = (fixture.nativeElement as HTMLElement).querySelector(
      'app-header',
    )!;
  });

  async function addressAfterClicking(element: HTMLElement): Promise<string> {
    element.click();
    await fixture.whenStable();
    return router.url;
  }

  function linkByText(selector: string, text: string): HTMLElement {
    const link = Array.from(
      header.querySelectorAll<HTMLElement>(selector),
    ).find((candidate) => candidate.textContent?.trim() === text);
    if (!link) {
      throw new Error(`No "${text}" in ${selector}`);
    }
    return link;
  }

  const desktopLinks = [
    ['About me', '/about-me'],
    ['Curriculum vitæ', '/cv'],
    ['Portfolio', '/portfolio'],
  ];
  for (const [label, address] of desktopLinks) {
    it(`leads to ${address} with the desktop "${label}" link`, async () => {
      const link = linkByText('.nav a', label);

      expect(link.getAttribute('href')).toBe(address);
      expect(await addressAfterClicking(link)).toBe(address);
    });
  }

  it('leads to /contact with the desktop "Contact" button', async () => {
    const button = linkByText('.header__contact-link button', 'Contact');

    expect(await addressAfterClicking(button)).toBe('/contact');
  });

  it('leads to Home with the logo', async () => {
    const logo = header.querySelector<HTMLElement>('a.header__link')!;

    expect(logo.getAttribute('href')).toBe('/');
    expect(await addressAfterClicking(logo)).toBe('/');
  });

  // Ordinary links, which reload the page, so they are read and not clicked.
  const mobileLinks = [
    ['About me', '/about-me'],
    ['Curriculum vitæ', '/cv'],
    ['Portfolio', '/portfolio'],
    ['Contact', '/contact'],
  ];
  for (const [label, address] of mobileLinks) {
    it(`points the mobile "${label}" link to ${address}`, () => {
      const link = linkByText('.mobile-menu a', label);

      expect(link.getAttribute('href')).toBe(address);
    });
  }
});
