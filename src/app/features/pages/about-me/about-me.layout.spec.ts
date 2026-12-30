// The `about-page` Brief, "Look" and its edge cases. The values are written
// here as the Brief's table has them.
import { TestBed } from '@angular/core/testing';

import { AboutMeComponent } from './about-me.component';
import { colors } from '../../../../styles/tokens';
import {
  box,
  inWidth,
  overflowOf,
  rgb,
  styleOf,
} from '../../../../testing/layout';

describe('about-page look', () => {
  let page: HTMLElement;

  beforeEach(async () => {
    const fixture = TestBed.createComponent(AboutMeComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    page = fixture.nativeElement;
  });

  const all = (selector: string) =>
    Array.from(page.querySelectorAll<HTMLElement>(selector));
  const one = (selector: string) => all(selector)[0];
  const css = (selector: string, ...names: string[]) => {
    const style = styleOf(one(selector));
    return names.map((name) => style.getPropertyValue(name));
  };

  it('colors the sections and texts with the tokens', () => {
    expect(
      all('section').map((section) => styleOf(section).backgroundColor),
    ).toEqual([colors.background, colors.surface, colors.background].map(rgb));
    for (const [selector, color] of [
      ['h1', colors.textStrong],
      ['h2', colors.textStrong],
      ['p', colors.textSoft],
      ['dt', colors.primary],
      ['dd', colors.text],
    ]) {
      expect(css(selector, 'color'))
        .withContext(selector)
        .toEqual([rgb(color)]);
    }
    expect(css('.portrait', 'background-color', 'border-radius')).toEqual([
      rgb(colors.border),
      '14px',
    ]);
  });

  it('keeps its text sizes over the global ones', () => {
    expect(css('dt', 'font-size', 'font-weight', 'margin-bottom')).toEqual([
      '22px',
      '800',
      '10px',
    ]);
    expect(css('dd', 'font-size', 'line-height')).toEqual(['18px', '27.9px']);
    expect(css('.cthulhu p', 'font-size', 'line-height')).toEqual([
      '18px',
      '28.8px',
    ]);
  });

  // Width, size of the h1, the h2 and the introduction's paragraphs, side
  // padding, interests per row, and the gallery's columns and gap.
  const widths = [
    [1280, '64px', '52px', '21px', '64px', 4, 4, '20px'],
    [768, '40px', '33.792px', '18px', '38.4px', 2, 3, '16px'],
    [375, '40px', '32px', '18px', '20px', 1, 2, '12px'],
    [320, '40px', '32px', '18px', '20px', 1, 2, '12px'],
  ] as const;
  for (const [width, h1, h2, text, side, columns, tiles, gap] of widths) {
    it(`has the sizes, columns and spacing of ${width} px, with no sideways scroll`, () => {
      const measured = inWidth(page, width, () => {
        const interests = all('dl > div').map(box);
        const images = all('app-image-gallery li').map(box);
        const portrait = box(one('.portrait'));
        const texts = box(one('.introduction__texts'));
        return {
          sizes: [
            ...css('h1', 'font-size'),
            ...css('h2', 'font-size'),
            ...css('.introduction p', 'font-size'),
          ],
          padding: css('section', 'padding-top', 'padding-left'),
          portrait: [portrait.width, portrait.height],
          stacked: texts.top >= portrait.bottom,
          columns: interests.filter(({ top }) => top === interests[0].top)
            .length,
          tiles: images.filter(({ top }) => top === images[0].top).length,
          gap: css('app-image-gallery ul', 'row-gap', 'column-gap'),
          overflow: overflowOf(page),
        };
      });

      expect(measured.sizes).toEqual([h1, h2, text]);
      expect(measured.padding).toEqual(['88px', side]);
      expect(measured.portrait).toEqual([200, 236]);
      expect(measured.stacked).toBe(width < 600);
      expect(measured.columns).toBe(columns);
      expect(measured.tiles).toBe(tiles);
      expect(measured.gap).toEqual([gap, gap]);
      expect(measured.overflow).toBe(0);
    });
  }

  it('centers a column of at most 1200 px', () => {
    const columns = inWidth(page, 1600, () =>
      all('.section__column').map((column) => {
        const { left, width } = box(column);
        return [left, width];
      }),
    );

    expect(columns).toEqual([
      [200, 1200],
      [200, 1200],
      [200, 1200],
    ]);
  });

  // The portrait is slow or fails: nothing around it depends on it.
  it("keeps the frame's size and the texts in place without the portrait", () => {
    const places = inWidth(page, 1280, () => {
      const read = () =>
        all('.portrait, .introduction__texts').map((element) => {
          const { x, y, width, height } = box(element);
          return [x, y, width, height];
        });
      const before = read();
      one('img').remove();
      return [before, read()];
    });

    expect(places[0][0].slice(2)).toEqual([200, 236]);
    expect(places[1]).toEqual(places[0]);
  });
});
