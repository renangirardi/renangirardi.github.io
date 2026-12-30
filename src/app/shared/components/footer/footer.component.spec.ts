import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FooterComponent } from './footer.component';

describe('FooterComponent', () => {
  let component: FooterComponent;
  let fixture: ComponentFixture<FooterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FooterComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

describe('FooterComponent contents and colors', () => {
  let page: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FooterComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(FooterComponent);
    fixture.detectChanges();
    page = fixture.nativeElement;
  });

  it('shows the heading, the LinkedIn link and the drawing', async () => {
    const link = page.querySelector('a')!;
    const drawing = page.querySelector('img')!;

    await drawing.decode();

    expect(page.querySelector('h2')!.textContent!.trim()).toBe(
      'Want to talk about work or ideas?',
    );
    expect(link.textContent!.trim()).toBe('Message me on LinkedIn');
    expect(link.getAttribute('href')).toBe(
      'https://www.linkedin.com/in/renan-girardi-freitas-6603b01a1/',
    );
    expect(drawing.getAttribute('src')).toBe(
      'assets/images/tentacles-footer.svg',
    );
    expect(drawing.getAttribute('alt')).toBe('');
    expect(drawing.naturalWidth).toBeGreaterThan(0);
  });

  it('has the footer color when the app gives it the section class', () => {
    page.classList.add('primary-background');
    document.body.appendChild(page);

    expect(getComputedStyle(page).backgroundColor).toBe('rgb(2, 8, 9)');
    page.remove();
  });
});
