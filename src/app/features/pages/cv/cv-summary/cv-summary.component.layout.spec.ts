// The `resume-summary` Brief: no motion (criterion 2), the values of its "Look"
// table over the global styles, and its edge cases about layout.
import { TestBed } from '@angular/core/testing';

import { colors } from '../../../../../styles/tokens';
import { CvSummaryComponent } from './cv-summary.component';
import { LanguageService } from '../../../../core/services/language.service';
import { inNarrowFrame } from '../../../../../testing/narrow-frame';

async function render(language: 'en' | 'pt-BR' = 'en'): Promise<HTMLElement> {
  spyOnProperty(LanguageService.prototype, 'current').and.returnValue(language);
  await TestBed.configureTestingModule({
    imports: [CvSummaryComponent],
  }).compileComponents();
  const fixture = TestBed.createComponent(CvSummaryComponent);
  fixture.detectChanges();
  return fixture.nativeElement;
}

// Lays the component out in a document of the given width, tall enough to have
// no scrollbar, and reads from it before removing it.
function inWidth<T>(page: HTMLElement, width: number, read: () => T): T {
  const frame = inNarrowFrame(page);
  const element = frame.window.frameElement as HTMLElement;
  element.style.width = `${width}px`;
  element.style.height = '6000px';
  element.style.border = '0';
  const result = read();
  frame.remove();
  return result;
}

const styleOf = (element: Element) =>
  element.ownerDocument.defaultView!.getComputedStyle(element);
const box = (element: Element) => element.getBoundingClientRect();

// The computed values of the named properties of the first match.
function values(page: HTMLElement, selector: string, names: string[]) {
  const style = styleOf(page.querySelector(selector)!);
  return names.map((name) => style.getPropertyValue(name));
}

// A token as the browser writes it.
function rgb(hex: string): string {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return `rgb(${r}, ${g}, ${b})`;
}

const SECTION = 'section:first-child';
const TEXT = ['font-size', 'line-height', 'font-weight', 'color', 'text-align'];

describe('Résumé summary motion and layout', () => {
  it('has no fade-in, animation or transition', async () => {
    const page = await render();
    const section = page.querySelector(SECTION)!;
    const all = [section, ...Array.from(section.querySelectorAll('*'))];

    const moving = all.flatMap((element) =>
      [undefined, '::before', '::after']
        .map((pseudo) => getComputedStyle(element, pseudo))
        .filter(
          (style) =>
            style.animationName !== 'none' || style.transitionDuration !== '0s',
        )
        .map(() => element.className || element.tagName),
    );

    expect(moving).toEqual([]);
    expect(all.filter((e) => e.matches('.fade-in, [appFadeIn]'))).toEqual([]);
    expect(section.getAnimations({ subtree: true })).toEqual([]);
  });

  // `rem` changes at 950 and 768 px, so one width in each range.
  for (const [width, size, line, spacing, paragraph, leading] of [
    [1280, '52px', '54.6px', '-1.04px', '21px', '33.6px'],
    [900, '39.6px', '41.58px', '-0.792px', '18px', '28.8px'],
    [375, '32px', '33.6px', '-0.64px', '18px', '28.8px'],
  ] as const) {
    it(`keeps the design's text styles over the global ones at ${width} px`, async () => {
      const page = await render();

      const found = inWidth(page, width, () => ({
        heading: values(page, 'h2', [...TEXT, 'letter-spacing']),
        paragraph: values(page, 'p', TEXT),
      }));

      expect(found).toEqual({
        heading: [
          size,
          line,
          '800',
          rgb(colors.textStrong),
          jasmine.stringMatching(/^(start|left)$/),
          spacing,
        ],
        paragraph: [
          paragraph,
          leading,
          '400',
          rgb(colors.textSoft),
          jasmine.stringMatching(/^(start|left)$/),
        ],
      });
    });
  }

  // The space before the skills is the old section's own top padding.
  for (const [width, sides, before] of [
    [1600, 80, 90],
    [1280, 64, 90],
    [900, 45, 50.4],
    [375, 20, 36],
  ] as const) {
    it(`keeps the design's spacing and column at ${width} px`, async () => {
      const page = await render();

      const found = inWidth(page, width, () => {
        const section = page.querySelector(SECTION)!;
        const column = box(section.firstElementChild!);
        const heading = box(section.querySelector('h2')!);
        const text = box(section.querySelector('p')!);
        // Read in the same task, before the fade-in can move the block.
        const skills = page.querySelector('section:nth-child(2) > div')!;
        return {
          padding: styleOf(section).padding,
          background: styleOf(section).backgroundColor,
          column: [column.left, column.width],
          between: Math.round(text.top - heading.bottom),
          before: Math.round((box(skills).top - box(section).bottom) * 10) / 10,
        };
      });

      const inner = width - 2 * sides;
      const columnWidth = Math.min(inner, 1200);
      expect(found).toEqual({
        padding: `96px ${sides}px 0px`,
        // The page's `background` shows through.
        background: 'rgba(0, 0, 0, 0)',
        column: [sides + (inner - columnWidth) / 2, columnWidth],
        between: 24,
        before,
      });
    });
  }

  it('limits the paragraph to 62ch and wraps it prettily', async () => {
    const page = await render();

    const found = inWidth(page, 1280, () => {
      const paragraph = page.querySelector('p')!;
      const probe = page.ownerDocument.createElement('span');
      probe.style.display = 'block';
      probe.style.width = '62ch';
      const width = box(paragraph).width;
      paragraph.appendChild(probe);
      return {
        width,
        limit: box(probe).width,
        wrap: styleOf(paragraph).getPropertyValue('text-wrap'),
      };
    });

    expect(found.width).toBeCloseTo(found.limit, 0);
    expect(found.wrap).toBe('pretty');
  });

  for (const [width, wrap] of [
    [320, 'anywhere'],
    [600, 'anywhere'],
    [601, 'normal'],
  ] as const) {
    it(`has overflow-wrap ${wrap} at ${width} px`, async () => {
      const page = await render();

      const found = inWidth(page, width, () =>
        ['h2', 'p'].map(
          (selector) => values(page, selector, ['overflow-wrap'])[0],
        ),
      );

      expect(found).toEqual([wrap, wrap]);
    });
  }

  // Edge case: text at 200%. Each text doubles from its own size.
  for (const language of ['en', 'pt-BR'] as const) {
    for (const width of [1280, 768, 375, 320]) {
      it(`neither cuts, overlaps nor overflows with text at 200% at ${width} px in ${language}`, async () => {
        const page = await render(language);

        const found = inWidth(page, width, () => {
          const section = page.querySelector<HTMLElement>(SECTION)!;
          const texts = Array.from(
            section.querySelectorAll<HTMLElement>('h2, p'),
          );
          const sizes = texts.map((e) => parseFloat(styleOf(e).fontSize));
          texts.forEach((e, i) => (e.style.fontSize = `${2 * sizes[i]}px`));
          const [heading, paragraph] = texts.map((element) => {
            const range = page.ownerDocument.createRange();
            range.selectNodeContents(element);
            return range.getBoundingClientRect();
          });
          return {
            outside: [heading, paragraph].filter(
              (rect) => rect.left < 0 || rect.right > width,
            ).length,
            covering: heading.bottom > paragraph.top,
            cut: paragraph.bottom > box(section).bottom + 1,
            overflow: section.scrollWidth - section.clientWidth,
          };
        });

        expect(found).toEqual({
          outside: 0,
          covering: false,
          cut: false,
          overflow: 0,
        });
      });
    }
  }
});
