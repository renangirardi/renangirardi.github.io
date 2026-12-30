// The look of the bar at the widths of the `site-header` Brief, with the site's
// font: heights, rows, targets and enlarged text.
import { box, enlarged, moving, overflowOf } from '../../../../testing/layout';
import { mountApp } from '../../../../testing/mount-app';
import { inNarrowFrame } from '../../../../testing/narrow-frame';
import { restoreDocument } from '../../../../testing/restore-document';

describe('HeaderComponent at each width', () => {
  restoreDocument();
  const site = mountApp();

  // As `inWidth`, but reads only once the frame has loaded the font, which
  // decides where the menu wraps.
  async function inWidthWithFont<T>(width: number, read: () => T): Promise<T> {
    const header = site.app.querySelector<HTMLElement>('header')!;
    const frame = inNarrowFrame(header);
    const element = frame.window.frameElement as HTMLElement;
    element.style.width = `${width}px`;
    element.style.border = '0';
    box(header);
    const { fonts } = header.ownerDocument;
    await fonts.ready;
    expect(fonts.check('16px "Schibsted Grotesk"', 'Renan'))
      .withContext("the site's font")
      .toBeTrue();
    const result = read();
    frame.remove();
    return result;
  }

  const header = () => document.querySelector('iframe')!.contentDocument!;
  const barElements = (selector: string) =>
    Array.from(header().querySelectorAll<HTMLElement>(selector));

  // The rows of the menu, from the top: how many links each has. And whether
  // the menu starts below the logo.
  function menu() {
    const tops = barElements('nav a').map((link) => box(link).top);
    const rows = [...new Set(tops)].map(
      (top) => tops.filter((other) => other === top).length,
    );
    const logo = box(barElements('.header__link')[0]);
    return { rows, below: Math.min(...tops) >= logo.bottom };
  }

  // Width, height of the header, links in each row, below the logo.
  const widths = [
    [1280, 80, [5], false],
    [768, 80, [5], false],
    [375, 112, [5], true],
    [360, 112, [5], true],
    [320, 156, [4, 1], true],
  ] as const;

  for (const address of ['/about', '/pt/about']) {
    for (const [width, height, rows, below] of widths) {
      describe(`at ${width} px on ${address}`, () => {
        beforeEach(() => site.open(address));

        it(`is ${height} px high, with the menu in ${rows.length} row(s)`, async () => {
          const found = await inWidthWithFont(width, () => ({
            height: box(barElements('header')[0]).height,
            ...menu(),
            overflow: overflowOf(barElements('header')[0]),
          }));

          expect(found).toEqual({
            height,
            rows: [...rows],
            below,
            overflow: 0,
          });
        });

        if (width <= 480) {
          it('spreads the first row of the menu from edge to edge, 20 px in', async () => {
            const found = await inWidthWithFont(width, () => {
              const links = barElements('nav a').map(box);
              const first = links.filter((link) => link.top === links[0].top);
              return [first[0].left, first[first.length - 1].right];
            });

            expect(found[0]).toBeCloseTo(20, 0);
            expect(found[1]).toBeCloseTo(width - 20, 0);
          });
        }

        it('has links of at least 44 px, inside the window', async () => {
          const found = await inWidthWithFont(width, () =>
            barElements('a').map((link) => box(link).toJSON() as DOMRect),
          );

          expect(found.length).toBe(6);
          for (const [index, rect] of found.entries()) {
            expect(rect.height)
              .withContext(`link ${index}`)
              .toBeGreaterThanOrEqual(44);
            expect(rect.width)
              .withContext(`link ${index}`)
              .toBeGreaterThanOrEqual(44);
            expect(rect.left).toBeGreaterThanOrEqual(0);
            expect(rect.right).toBeLessThanOrEqual(width);
          }
        });

        it('keeps every text apart and on screen at twice its size', async () => {
          const found = await inWidthWithFont(width, () =>
            enlarged(barElements('header')[0], width, '.header__name, nav a'),
          );

          expect(found).toEqual({
            texts: 6,
            outside: [],
            covering: [],
            overflow: 0,
          });
        });
      });
    }
  }

  it('moves nothing: no animation and no transition', async () => {
    await site.open('/about');

    expect(moving(site.app.querySelector('header')!)).toEqual([]);
  });
});
