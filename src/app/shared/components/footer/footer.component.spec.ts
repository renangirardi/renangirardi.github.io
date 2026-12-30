import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FooterComponent } from './footer.component';

describe('FooterComponent', () => {
  let component: FooterComponent;
  let fixture: ComponentFixture<FooterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FooterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

describe('FooterComponent logo and colors', () => {
  let page: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FooterComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(FooterComponent);
    fixture.detectChanges();
    page = fixture.nativeElement;
  });

  it('shows the new logo by the name, as decoration', async () => {
    const logo = page.querySelector<HTMLImageElement>('.footer__title img')!;

    await logo.decode();

    expect(logo.getAttribute('src')).toBe('assets/images/deep-mark.svg');
    expect(logo.getAttribute('alt')).toBe('');
    expect(logo.naturalWidth).toBeGreaterThan(0);
    expect(page.querySelector('.footer__title')!.textContent!.trim()).toBe(
      'Renan Girardi',
    );
  });

  it('has the footer color when the app gives it the section class', () => {
    page.classList.add('primary-background');
    document.body.appendChild(page);

    expect(getComputedStyle(page).backgroundColor).toBe('rgb(2, 8, 9)');
    page.remove();
  });
});
