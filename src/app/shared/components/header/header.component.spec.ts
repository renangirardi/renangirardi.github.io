import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';

import { HeaderComponent } from './header.component';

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
    const link = getComputedStyle(page.querySelector('.nav a')!);

    expect(link.color).toBe('rgb(255, 255, 255)');
    expect(link.textDecorationLine).toBe('none');
  });
});
