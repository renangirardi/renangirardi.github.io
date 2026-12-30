// The `resume-certificates` Brief: no motion (criterion 2), the values of its
// "Look" table for the degrees over the global styles, and its edge cases
// about layout.
import { TestBed } from '@angular/core/testing';

import { colors } from '../../../../../styles/tokens';
import {
  box,
  enlarged,
  inWidth,
  moving,
  overflowOf,
  rgb,
  styleOf,
  textBox,
  values,
} from '../../../../../testing/layout';
import { LanguageService } from '../../../../core/services/language.service';
import { CvEducationComponent } from './cv-education.component';

async function render(language: 'en' | 'pt-BR' = 'en'): Promise<HTMLElement> {
  spyOnProperty(LanguageService.prototype, 'current').and.returnValue(language);
  await TestBed.configureTestingModule({
    imports: [CvEducationComponent],
  }).compileComponents();
  const fixture = TestBed.createComponent(CvEducationComponent);
  fixture.detectChanges();
  return fixture.nativeElement;
}

const TEXT = ['font-size', 'line-height', 'font-weight', 'color'];
const LIST = 'section ul';
const ROW = 'section ul > li';
const WHERE = 'li > div:first-child';
const BODY = 'li > div + div';
const YEARS = 'li > div > span + span';
const TAG = 'p + ul > li';

describe('Résumé degrees motion and layout', () => {
  it('has no fade-in, animation or transition', async () => {
    const page = await render();

    expect(moving(page)).toEqual([]);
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
        heading: values(page, 'h2', [...TEXT, 'letter-spacing']),
        years: values(page, YEARS, [...TEXT, 'font-variant-numeric']),
        institution: values(page, 'a', [
          ...TEXT,
          'text-decoration-line',
          'text-decoration-color',
          'text-underline-offset',
        ]),
        course: values(page, 'h3', [...TEXT, 'letter-spacing']),
        description: values(page, 'p', TEXT),
        tag: values(page, TAG, ['font-size', 'font-weight', 'color']),
      }));

      expect(found).toEqual({
        heading: [size, line, '800', rgb(colors.textStrong), spacing],
        years: ['16px', '24px', '400', rgb(colors.textMuted), 'tabular-nums'],
        institution: [
          '16px',
          '24px',
          '500',
          rgb(colors.textStrong),
          'underline',
          rgb(colors.primary),
          '4px',
        ],
        course: ['22px', '27.5px', '700', rgb(colors.text), '-0.44px'],
        description: ['17px', '26.35px', '400', rgb(colors.text)],
        tag: ['14px', '500', rgb(colors.text)],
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
        padding: `96px ${sides}px 0px`,
        // The page's `background` shows through.
        background: 'rgba(0, 0, 0, 0)',
        column: [sides + (inner - columnWidth) / 2, columnWidth],
        between: 40,
      });
    });
  }

  it('lays out the rows and tags as the design does', async () => {
    const page = await render();

    const found = inWidth(page, 1280, () => ({
      list: values(page, LIST, ['list-style-type']),
      row: values(page, ROW, [
        'display',
        'flex-wrap',
        'align-items',
        'row-gap',
        'column-gap',
        'padding',
      ]),
      where: values(page, WHERE, ['flex', 'flex-direction', 'row-gap']),
      body: values(page, BODY, [
        'flex',
        'min-width',
        'flex-direction',
        'row-gap',
      ]),
      tags: values(page, 'p + ul', [
        'list-style-type',
        'margin-top',
        'flex-wrap',
        'row-gap',
        'column-gap',
      ]),
      tag: values(page, TAG, [
        'padding',
        'border-top-style',
        'border-top-color',
        'border-radius',
      ]),
    }));

    // Chromium 159 reports `flex-start` as `flow-start`; other versions do not.
    expect(found.row[2]).toMatch(/^(flex|flow)-start$/);
    expect(found).toEqual({
      list: ['none'],
      row: ['flex', 'wrap', found.row[2], '12px', '64px', '32px 0px'],
      where: ['1 1 240px', 'column', '4px'],
      body: ['999 1 560px', '0px', 'column', '14px'],
      tags: ['none', '4px', 'wrap', '8px', '8px'],
      tag: ['5px 12px', 'solid', rgb(colors.borderStrong), '6px'],
    });
  });

  it('keeps each description at most 75ch wide', async () => {
    const page = await render();

    const found = inWidth(page, 1280, () => {
      const text = page.querySelector('p')!;
      const measure = text.cloneNode() as HTMLElement;
      measure.style.maxWidth = 'none';
      measure.style.width = '75ch';
      text.parentElement!.appendChild(measure);
      return [box(text).width, box(measure).width];
    });

    expect(found[0]).toBeCloseTo(found[1], 1);
  });

  // Edge case: a logo that does not load keeps its tile.
  for (const loaded of [true, false]) {
    it(`draws each logo tile 144 by 72, above the years, ${loaded ? 'with its logo' : 'without one'}`, async () => {
      const page = await render();
      if (!loaded) {
        page
          .querySelectorAll('img')
          .forEach((img) => img.removeAttribute('src'));
      }

      const found = inWidth(page, 1280, () =>
        Array.from(page.querySelectorAll('img'), (img) => {
          const tile = img.parentElement!;
          const years = tile.nextElementSibling!;
          return {
            size: [box(tile).width, box(tile).height],
            style: [
              styleOf(tile).backgroundColor,
              styleOf(tile).borderRadius,
              styleOf(tile).padding,
              styleOf(img).objectFit,
            ],
            below: Math.round(box(years).top - box(tile).bottom),
            institutionBelow:
              box(years.nextElementSibling!).top >= box(tile).bottom,
          };
        }),
      );

      expect(found).toEqual(
        Array(3).fill({
          size: [144, 72],
          style: [rgb(colors.logoTileLight), '8px', '12px', 'contain'],
          // 8 of margin and the 4 between the parts of the side.
          below: 12,
          institutionBelow: true,
        }),
      );
    });
  }

  it("fits each logo inside its tile's padding", async () => {
    const page = await render();

    const found = inWidth(page, 1280, () =>
      Array.from(page.querySelectorAll('img'), (img) => [
        box(img).width,
        box(img).height,
      ]),
    );

    expect(found).toEqual(Array(3).fill([120, 48]));
  });

  // At one device pixel for each px the browser rounds 1.5 px down, so the
  // widths are read with the page zoomed to two.
  it('draws a 1.5 px line above each degree and below the last', async () => {
    const page = await render();

    const found = inWidth(page, 1280, () => {
      page.ownerDocument.documentElement.style.zoom = '2';
      return Array.from(
        page.querySelectorAll('section ul:has(h3), section ul > li:has(h3)'),
        (element) => {
          const style = styleOf(element);
          return [
            style.borderTopWidth,
            style.borderBottomWidth,
            style.borderTopStyle === 'none' ? 'none' : style.borderTopColor,
          ];
        },
      );
    });

    expect(found).toEqual([
      ['0px', '1.5px', 'none'],
      ...Array(3).fill(['1.5px', '0px', rgb(colors.border)]),
    ]);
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
    it(`puts the course ${beside ? 'beside' : 'below'} the institution at ${width} px`, async () => {
      const page = await render();

      const found = inWidth(page, width, () => ({
        overflow: overflowOf(page),
        rows: Array.from(
          page.querySelectorAll('section ul > li:has(h3)'),
          (row) => {
            const [where, body] = Array.from(row.children, box);
            return beside
              ? body.left > where.right && body.top === where.top
              : body.top >= where.bottom && body.left === where.left;
          },
        ),
      }));

      expect(found).toEqual({ overflow: 0, rows: Array(3).fill(true) });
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
        ['h2', 'h3', 'p', 'a', TAG].map(
          (selector) => values(page, selector, ['overflow-wrap'])[0],
        ),
      );

      expect(found).toEqual(Array(5).fill(wrap));
    });
  }

  // Edge case: text at 200%.
  for (const language of ['en', 'pt-BR'] as const) {
    for (const width of [1280, 768, 375, 320]) {
      it(`neither cuts, overlaps nor scrolls sideways with text at 200% at ${width} px in ${language}`, async () => {
        const page = await render(language);

        const found = inWidth(page, width, () => {
          const result = enlarged(
            page,
            width,
            `h2, h3, p, a, ${YEARS}, ${TAG}`,
          );
          const bottom = box(page.querySelector('section')!).bottom;
          const last = page.querySelectorAll(TAG);
          return {
            ...result,
            cut: textBox(last[last.length - 1]).bottom > bottom,
          };
        });

        // The heading, 4 texts of each of the 3 degrees and 27 tags.
        expect(found).toEqual({
          texts: 40,
          outside: [],
          covering: [],
          overflow: 0,
          cut: false,
        });
      });
    }
  }
});
