import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';

import { HeaderComponent } from './header.component';
import { inNarrowFrame } from '../../../../testing/narrow-frame';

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

describe('HeaderComponent logo and menu', () => {
  let page: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderComponent, RouterModule.forRoot([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(HeaderComponent);
    fixture.detectChanges();
    page = fixture.nativeElement;
  });

  it('shows the new logo by the name, as decoration, inside the link to Home', async () => {
    const logo = page.querySelector<HTMLImageElement>('a.header__link img')!;

    await logo.decode();

    expect(logo.getAttribute('src')).toBe('assets/images/deep-mark.svg');
    expect(logo.getAttribute('alt')).toBe('');
    expect(logo.naturalWidth).toBeGreaterThan(0);
    expect(page.querySelector('a.header__link')!.textContent!.trim()).toBe(
      'Renan Girardi',
    );
  });

  it('writes the menu links light, without underline', () => {
    const link = getComputedStyle(page.querySelector('.nav__item a')!);

    expect(link.color).toBe('rgb(255, 255, 255)');
    expect(link.textDecorationLine).toBe('none');
  });

  describe('mobile menu on a narrow screen', () => {
    let frame: ReturnType<typeof inNarrowFrame>;
    const element = (selector: string) =>
      page.querySelector<HTMLElement>(selector)!;

    // Where the menu ends up once any animation or transition is over.
    function menuTop() {
      const menu = element('.mobile-menu');
      menu.getBoundingClientRect();
      menu.getAnimations().forEach((animation) => animation.finish());
      return Math.round(menu.getBoundingClientRect().top);
    }

    beforeEach(() => (frame = inNarrowFrame(page)));
    afterEach(() => frame.remove());

    it('is off screen while closed and without focus', () => {
      expect(menuTop()).toBeLessThan(0);
    });

    it('comes on screen when keyboard focus enters it', () => {
      element('.mobile-menu a').focus();

      expect(menuTop()).toBe(0);
    });

    it('comes on screen on focus also after it was opened and closed', () => {
      element('#menu-toggle').click();
      element('#close-menu').click();
      expect(menuTop()).toBeLessThan(0);

      element('.mobile-menu a').focus();

      expect(menuTop()).toBe(0);
    });

    it('goes off screen again when focus leaves it', () => {
      element('.mobile-menu a').focus();
      expect(menuTop()).toBe(0);

      element('.mobile-menu a').blur();

      expect(menuTop()).toBeLessThan(0);
    });
  });
});
