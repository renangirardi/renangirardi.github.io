// The `resume-skills` Brief: no motion (criterion 2), the values of its "Look"
// table over the global styles, and its edge cases about layout.
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { colors } from '../../../../../styles/tokens';
import { CvComponent } from '../cv.component';
import { CvSkillsComponent } from './cv-skills.component';
import { LanguageService } from '../../../../core/services/language.service';
import { inNarrowFrame } from '../../../../../testing/narrow-frame';

async function render(language: 'en' | 'pt-BR' = 'en'): Promise<HTMLElement> {
  spyOnProperty(LanguageService.prototype, 'current').and.returnValue(language);
  await TestBed.configureTestingModule({
    imports: [CvSkillsComponent],
  }).compileComponents();
  const fixture = TestBed.createComponent(CvSkillsComponent);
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
const overflowOf = (page: HTMLElement) => {
  const root = page.ownerDocument.documentElement;
  return root.scrollWidth - root.clientWidth;
};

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

const TEXT = [
  'font-size',
  'line-height',
  'font-weight',
  'letter-spacing',
  'color',
];
const LIST = 'section ul';
const GROUP = 'section ul > li';
const ITEMS = 'h3 + ul';
const ITEM = 'h3 + ul > li';

describe('Résumé skills motion and layout', () => {
  it('has no fade-in, animation or transition', async () => {
    const page = await render();

    const moving = [page, ...Array.from(page.querySelectorAll('*'))].flatMap(
      (element) =>
        [undefined, '::before', '::after']
          .map((pseudo) => getComputedStyle(element, pseudo))
          .filter(
            (style) =>
              style.animationName !== 'none' ||
              style.transitionDuration !== '0s',
          )
          .map(() => element.className || element.tagName),
    );

    expect(moving).toEqual([]);
    expect(page.querySelector('.fade-in, [appFadeIn]')).toBeNull();
    expect(page.getAnimations({ subtree: true })).toEqual([]);
  });

  // `rem` changes at 950 and 768 px, so one width in each range.
  for (const [width, size, line, spacing] of [
    [1280, '52px', '54.6px', '-1.04px'],
    [900, '39.6px', '41.58px', '-0.792px'],
    [375, '32px', '33.6px', '-0.64px'],
  ] as const) {
    it(`keeps the design's text styles over the global ones at ${width} px`, async () => {
      const page = await render();

      const found = inWidth(page, width, () => ({
        heading: values(page, 'h2', TEXT),
        name: values(page, 'h3', TEXT),
        item: values(page, ITEM, ['font-size', 'font-weight', 'color']),
      }));

      expect(found).toEqual({
        heading: [size, line, '800', spacing, rgb(colors.textStrong)],
        name: ['18px', '25.2px', '700', '-0.18px', rgb(colors.text)],
        item: ['14px', '500', rgb(colors.text)],
      });
    });
  }

  for (const [width, sides] of [
    [1600, 80],
    [1280, 64],
    [900, 45],
    [375, 20],
  ] as const) {
    it(`keeps the design's spacing and column at ${width} px`, async () => {
      const page = await render();

      const found = inWidth(page, width, () => {
        const section = page.querySelector('section')!;
        const column = box(section.firstElementChild!);
        const heading = box(section.querySelector('h2')!);
        const list = box(section.querySelector('ul')!);
        return {
          padding: styleOf(section).padding,
          background: styleOf(section).backgroundColor,
          column: [column.left, column.width],
          between: Math.round(list.top - heading.bottom),
        };
      });

      const inner = width - 2 * sides;
      const columnWidth = Math.min(inner, 1200);
      expect(found).toEqual({
        padding: `72px ${sides}px 104px`,
        // The page's `background` shows through.
        background: 'rgba(0, 0, 0, 0)',
        column: [sides + (inner - columnWidth) / 2, columnWidth],
        between: 40,
      });
    });

    it(`starts 72 px below the summary on the page at ${width} px`, async () => {
      await TestBed.configureTestingModule({
        imports: [CvComponent],
        providers: [provideRouter([])],
      }).compileComponents();
      const fixture = TestBed.createComponent(CvComponent);
      fixture.detectChanges();
      const page: HTMLElement = fixture.nativeElement;

      const space = inWidth(page, width, () => {
        const summary = page.querySelector('app-cv-summary section')!;
        const column = page.querySelector('app-cv-skills section > *')!;
        return Math.round((box(column).top - box(summary).bottom) * 10) / 10;
      });

      expect(space).toBe(72);
    });
  }

  it('lays out the groups and items as the design does', async () => {
    const page = await render();

    const found = inWidth(page, 1280, () => ({
      list: values(page, LIST, ['list-style-type']),
      group: values(page, GROUP, [
        'display',
        'flex-wrap',
        'align-items',
        'row-gap',
        'column-gap',
        'padding',
      ]),
      name: values(page, 'h3', ['flex']),
      items: values(page, ITEMS, [
        'flex',
        'min-width',
        'display',
        'flex-wrap',
        'row-gap',
        'column-gap',
        'list-style-type',
      ]),
      item: values(page, ITEM, [
        'padding',
        'border-top-style',
        'border-top-color',
        'border-radius',
      ]),
    }));

    expect(found).toEqual({
      list: ['none'],
      group: ['flex', 'wrap', 'baseline', '12px', '64px', '20px 0px'],
      name: ['1 1 240px'],
      items: ['999 1 560px', '0px', 'flex', 'wrap', '8px', '8px', 'none'],
      item: ['5px 12px', 'solid', rgb(colors.borderStrong), '6px'],
    });
  });

  it('draws a line above each group and below the last', async () => {
    const page = await render();

    const lines = Array.from(
      page.querySelectorAll('section ul:not(h3 + ul), section ul > li:has(h3)'),
      (element) => {
        const style = getComputedStyle(element);
        return [style.borderTopStyle, style.borderBottomStyle];
      },
    );

    expect(lines).toEqual([
      ['none', 'solid'],
      ...Array(6).fill(['solid', 'none']),
    ]);
    const group = page.querySelector(GROUP)!;
    expect(getComputedStyle(group).borderTopColor).toBe(rgb(colors.border));
  });

  // At one device pixel for each px the browser rounds 1.5 px down, so the
  // widths are read with the page zoomed to two.
  it('draws the lines and the boxes of the items 1.5 px wide', async () => {
    const page = await render();

    const found = inWidth(page, 1280, () => {
      page.ownerDocument.documentElement.style.zoom = '2';
      return [
        values(page, LIST, ['border-bottom-width'])[0],
        values(page, GROUP, ['border-top-width'])[0],
        values(page, ITEM, ['border-top-width'])[0],
      ];
    });

    expect(found).toEqual(['1.5px', '1.5px', '1.5px']);
  });

  // Side by side from about 960 px.
  for (const [width, beside] of [
    [1280, true],
    [980, true],
    [940, false],
    [768, false],
    [375, false],
    [320, false],
  ] as const) {
    it(`puts the items ${beside ? 'beside' : 'below'} their group's name at ${width} px`, async () => {
      const page = await render();

      const found = inWidth(page, width, () => ({
        overflow: overflowOf(page),
        groups: Array.from(page.querySelectorAll('h3'), (heading) => {
          const name = box(heading);
          const items = box(heading.nextElementSibling!);
          return beside
            ? items.left > name.right && items.top < name.bottom
            : items.top >= name.bottom && items.left === name.left;
        }),
      }));

      expect(found).toEqual({ overflow: 0, groups: Array(6).fill(true) });
    });
  }

  for (const [width, wrap] of [
    [320, 'anywhere'],
    [600, 'anywhere'],
    [601, 'normal'],
  ] as const) {
    it(`has overflow-wrap ${wrap} at ${width} px`, async () => {
      const page = await render();

      const found = inWidth(page, width, () =>
        ['h2', 'h3', ITEM].map(
          (selector) => values(page, selector, ['overflow-wrap'])[0],
        ),
      );

      expect(found).toEqual([wrap, wrap, wrap]);
    });
  }

  // Edge case: text at 200%. Every text doubles from its own size.
  for (const language of ['en', 'pt-BR'] as const) {
    for (const width of [1280, 768, 375, 320]) {
      it(`neither cuts, overlaps nor scrolls sideways with text at 200% at ${width} px in ${language}`, async () => {
        const page = await render(language);

        const found = inWidth(page, width, () => {
          const texts = Array.from(
            page.querySelectorAll<HTMLElement>('h2, h3, h3 + ul > li'),
          );
          const sizes = texts.map((e) => parseFloat(styleOf(e).fontSize));
          texts.forEach((e, i) => (e.style.fontSize = `${2 * sizes[i]}px`));
          const drawn = texts.map((element) => {
            const range = page.ownerDocument.createRange();
            range.selectNodeContents(element);
            return { element, rect: range.getBoundingClientRect() };
          });
          const outside = drawn.filter(
            ({ element, rect }) =>
              rect.left < 0 ||
              rect.right > width ||
              rect.right > box(element).right + 1,
          );
          const covering = drawn.filter(({ rect }, i) =>
            drawn
              .slice(i + 1)
              .some(
                ({ rect: other }) =>
                  rect.right > other.left + 1 &&
                  rect.left < other.right - 1 &&
                  rect.bottom > other.top + 4 &&
                  rect.top < other.bottom - 4,
              ),
          );
          const bottom = box(page.querySelector('section')!).bottom;
          return {
            outside: outside.map(({ element }) => element.textContent!.trim()),
            covering: covering.map(({ element }) =>
              element.textContent!.trim(),
            ),
            cut: drawn.filter(({ rect }) => rect.bottom > bottom + 1).length,
            overflow: overflowOf(page),
          };
        });

        expect(found).toEqual({
          outside: [],
          covering: [],
          cut: 0,
          overflow: 0,
        });
      });
    }
  }
});
