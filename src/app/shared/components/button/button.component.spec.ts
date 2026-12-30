import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';

import { ButtonComponent } from './button.component';

describe('ButtonComponent', () => {
  let component: ButtonComponent;
  let fixture: ComponentFixture<ButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonComponent, RouterModule.forRoot([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

describe('ButtonComponent look', () => {
  const clear = 'rgba(0, 0, 0, 0)';
  const yellow = 'rgb(246, 203, 69)';
  const outlined = {
    background: clear,
    border: 'rgb(79, 138, 134)',
    color: 'rgb(255, 255, 255)',
  };
  const looks = {
    primary: {
      background: yellow,
      border: yellow,
      color: 'rgb(6, 31, 36)',
    },
    secondary: outlined,
    tertiary: outlined,
  };

  async function shown(style: string, size: string) {
    await TestBed.configureTestingModule({
      imports: [ButtonComponent, RouterModule.forRoot([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(ButtonComponent);
    fixture.componentRef.setInput('style', style);
    fixture.componentRef.setInput('size', size);
    fixture.componentRef.setInput('text', 'Contact me');
    fixture.detectChanges();
    const button = (fixture.nativeElement as HTMLElement).querySelector(
      'button',
    )!;
    return { button, computed: getComputedStyle(button) };
  }

  for (const [style, look] of Object.entries(looks)) {
    it(`draws the ${style} button with its colors, border and text`, async () => {
      const { computed } = await shown(style, 'medium');

      expect(computed.backgroundColor).toBe(look.background);
      expect(computed.color).toBe(look.color);
      expect(computed.borderTopColor).toBe(look.border);
      expect(computed.borderTopStyle).toBe('solid');
      expect(computed.borderTopWidth).toBe('2px');
      expect(computed.borderTopLeftRadius).toBe('8px');
      expect(computed.fontSize).toBe('16px');
      expect(computed.fontWeight).toBe('700');
      expect(computed.textTransform).toBe('none');
    });

    for (const size of ['small', 'medium', 'large']) {
      it(`makes the ${size} ${style} button at least 48 px high`, async () => {
        const { button } = await shown(style, size);

        expect(button.getBoundingClientRect().height).toBeGreaterThanOrEqual(
          48,
        );
      });
    }
  }

  it('keeps the shape and the 48 px for a style and size it does not know', async () => {
    const { button, computed } = await shown('unknown', 'unknown');

    expect(button.getBoundingClientRect().height).toBeGreaterThanOrEqual(48);
    expect(computed.borderTopLeftRadius).toBe('8px');
  });
});
