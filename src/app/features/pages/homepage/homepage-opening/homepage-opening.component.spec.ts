import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';

import { HomepageOpeningComponent } from './homepage-opening.component';
import { mountApp } from '../../../../../testing/mount-app';
import { mountOnHome } from '../../../../../testing/mount-on-home';
import { inNarrowFrame } from '../../../../../testing/narrow-frame';
import { restoreDocument } from '../../../../../testing/restore-document';

describe('HomepageOpeningComponent', () => {
  let component: HomepageOpeningComponent;
  let fixture: ComponentFixture<HomepageOpeningComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomepageOpeningComponent, RouterModule.forRoot([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HomepageOpeningComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

describe('HomepageOpeningComponent links', () => {
  const destinations = [['See projects', '/projects']];

  for (const [label, address] of destinations) {
    it(`leads from Home to ${address} with "${label}"`, async () => {
      const home = await mountOnHome(HomepageOpeningComponent);

      expect(await home.addressAfterClicking(label)).toBe(address);
    });
  }
});

// The `home-opening` Brief, criteria 1 and 2. The texts are written here as the
// Brief's table has them, never read from the application.
describe('HomepageOpeningComponent texts on the site', () => {
  restoreDocument();
  const site = mountApp();

  const english = [
    'Renan Girardi',
    'Senior Fullstack Engineer',
    'I build web and mobile products end to end, from Angular and React interfaces to Node.js APIs. At Dell Technologies since 2020, now as a Senior Software Engineer.',
    'See projects',
    'Download résumé',
  ];
  const portuguese = [
    'Renan Girardi',
    'Engenheiro fullstack sênior',
    'Crio produtos web e mobile de ponta a ponta, de interfaces em Angular e React a APIs em Node.js. Na Dell Technologies desde 2020, hoje como engenheiro de software sênior.',
    'Ver projetos',
    'Baixar currículo',
  ];
  const texts = () => site.textsOf('app-homepage-opening');

  it('shows the approved English texts, in order, at /', async () => {
    await site.open('/');

    expect(texts()).toEqual(english);
  });

  it('shows the approved Portuguese texts when /pt is the first page opened', async () => {
    await site.open('/pt');

    expect(texts()).toEqual(portuguese);
  });

  it('changes the texts with the language of the page, without a reload', async () => {
    await site.open('/');
    await site.open('/pt');
    expect(texts()).toEqual(portuguese);

    await site.open('/');
    expect(texts()).toEqual(english);
  });

  for (const address of ['/', '/pt']) {
    it(`has one heading in the opening of ${address}, an h1 with the name`, async () => {
      await site.open(address);

      const headings = site.app.querySelectorAll(
        'app-homepage-opening :is(h1, h2, h3, h4, h5, h6, [role="heading"])',
      );
      expect(
        Array.from(headings, (h) => [h.tagName, h.textContent!.trim()]),
      ).toEqual([['H1', 'Renan Girardi']]);
    });

    it(`no longer shows the welcome banner's texts at ${address}`, async () => {
      await site.open(address);

      expect(site.app.textContent).not.toContain("I'm glad you're here");
      expect(site.app.textContent).not.toContain('View my portfolio');
    });

    it(`starts no repeating timer when Home opens at ${address}`, async () => {
      const setInterval = spyOn(window, 'setInterval');

      await site.open(address);

      expect(setInterval).not.toHaveBeenCalled();
    });
  }
});

// Criteria 2 and 4, and the illustration's width on narrow screens, which the
// developer approved (the Brief's Look table).
describe('HomepageOpeningComponent on the page', () => {
  let page: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomepageOpeningComponent, RouterModule.forRoot([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(HomepageOpeningComponent);
    fixture.detectChanges();
    page = fixture.nativeElement;
  });

  const image = () => page.querySelector('img')!;

  it('has two Tab stops, the button and then the link', () => {
    const stops = Array.from(page.querySelectorAll<HTMLElement>('*')).filter(
      (element) => element.tabIndex >= 0,
    );

    expect(stops).toEqual([
      page.querySelector('button')!,
      page.querySelector('a')!,
    ]);
  });

  // A script cannot press Enter for the browser, so this checks what makes
  // Enter click: a native, enabled button that does not cancel the key. Where
  // the click leads is tested above and in `app.portuguese.spec.ts`.
  it('leaves Enter on the focused button to the browser, which clicks it', () => {
    const button = page.querySelector('button')!;
    button.focus();
    expect(document.activeElement).toBe(button);
    expect(button.disabled).toBeFalse();

    const notCancelled = button.dispatchEvent(
      new KeyboardEvent('keydown', {
        key: 'Enter',
        bubbles: true,
        cancelable: true,
      }),
    );

    expect(notCancelled).toBeTrue();
  });

  it('draws a decorative illustration with its dimensions', () => {
    expect(image().getAttribute('alt')).toBe('');
    expect(image().getAttribute('width')).toBe('640');
    expect(image().getAttribute('height')).toBe('760');
  });

  it("loads the illustration from the site's own address and keeps its proportions", async () => {
    // Rejects if the file is not served or is not an image.
    await image().decode();

    expect(new URL(image().src).origin).toBe(location.origin);
    expect(image().naturalWidth / image().naturalHeight).toBeCloseTo(
      640 / 760,
      2,
    );
    expect(image().offsetWidth / image().offsetHeight).toBeCloseTo(
      640 / 760,
      2,
    );
  });

  it('has no CSS animation or transition', () => {
    const moving = Array.from(page.querySelectorAll('*')).flatMap((element) =>
      [undefined, '::before', '::after']
        .map((pseudo) => getComputedStyle(element, pseudo))
        .filter(
          (style) =>
            style.animationName !== 'none' || style.transitionDuration !== '0s',
        )
        .map(() => element.className || element.tagName),
    );

    expect(moving).toEqual([]);
  });

  it('keeps the illustration no wider than the page on a narrow screen', () => {
    const frame = inNarrowFrame(page);

    const pageWidth = frame.window.document.documentElement.clientWidth;
    const drawn = image().getBoundingClientRect().width;
    frame.remove();

    // The frame is 375 px wide, less its scrollbar.
    expect(pageWidth).toBeLessThanOrEqual(375);
    expect(drawn).toBeGreaterThan(0);
    expect(drawn).toBeLessThanOrEqual(pageWidth);
  });
});
