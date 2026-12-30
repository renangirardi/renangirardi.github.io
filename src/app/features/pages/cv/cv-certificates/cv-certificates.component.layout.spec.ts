// The `resume-certificates` Brief: no motion (criterion 2) and the values of
// its "Look" table for the certificates over the global styles. What changes
// with the width of the screen is in the `.widths` spec.
import { colors } from '../../../../../styles/tokens';
import {
  box,
  inWidth,
  moving,
  rgb,
  styleOf,
  textBox,
  values,
} from '../../../../../testing/layout';
import {
  renderCertificates,
  toggle,
} from '../../../../../testing/render-certificates';

const TEXT = ['font-size', 'line-height', 'font-weight', 'color'];
const LIST = 'section ul';
const GROUP = 'section ul > li:has(h3)';
const NAMES = 'h3 + ul';
const CERTIFICATE = 'h3 + ul > li';
const NAME = 'h3 + ul > li > :first-child';
const ISSUED = 'h3 + ul > li > :last-child';
const OTHERS = 'button + div';

describe('Résumé certificates motion and layout', () => {
  for (const open of [false, true]) {
    it(`has no fade-in, animation or transition ${open ? 'open' : 'closed'}`, async () => {
      const page = await renderCertificates(open);

      expect(moving(page)).toEqual([]);
      expect(page.querySelector('.fade-in, [appFadeIn]')).toBeNull();
      expect(page.getAnimations({ subtree: true })).toEqual([]);
    });
  }

  // `rem` changes at 950 and 768 px, so one width in each range.
  for (const [width, size, line, spacing] of [
    [1280, '52px', '54.6px', '-1.04px'],
    [900, '39.6px', '41.58px', '-0.792px'],
    [375, '32px', '33.6px', '-0.64px'],
  ] as const) {
    it(`keeps the design's text styles over the global ones at ${width} px`, async () => {
      const page = await renderCertificates(true);

      const found = inWidth(page, width, () => ({
        heading: values(page, 'h2', [...TEXT, 'letter-spacing']),
        group: values(page, 'h3', [...TEXT, 'letter-spacing']),
        name: values(page, 'a', [
          ...TEXT,
          'text-decoration-line',
          'text-decoration-color',
          'text-underline-offset',
        ]),
        issued: values(page, ISSUED, [...TEXT, 'font-variant-numeric']),
        button: values(page, 'button', TEXT),
      }));

      expect(found).toEqual({
        heading: [size, line, '800', rgb(colors.textStrong), spacing],
        group: ['18px', '25.2px', '700', rgb(colors.text), '-0.18px'],
        name: [
          '17px',
          '25.5px',
          '500',
          rgb(colors.textStrong),
          'underline',
          rgb(colors.primary),
          '4px',
        ],
        issued: ['16px', '24px', '400', rgb(colors.textMuted), 'normal'],
        button: ['16px', '24px', '700', rgb(colors.textStrong)],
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
      const page = await renderCertificates(true);

      const found = inWidth(page, width, () => {
        const section = page.querySelector('section')!;
        const column = box(section.firstElementChild!);
        const heading = box(section.querySelector('h2')!);
        const list = box(section.querySelector('ul')!);
        const button = box(section.querySelector('button')!);
        const others = box(section.querySelector(OTHERS)!);
        return {
          padding: styleOf(section).padding,
          background: styleOf(section).backgroundColor,
          column: [column.left, column.width],
          headingToList: Math.round(list.top - heading.bottom),
          listToButton: Math.round(button.top - list.bottom),
          buttonToOthers: Math.round(others.top - button.bottom),
        };
      });

      const inner = width - 2 * sides;
      const columnWidth = Math.min(inner, 1200);
      expect(found).toEqual({
        padding: `72px ${sides}px 104px`,
        background: 'rgba(0, 0, 0, 0)',
        column: [sides + (inner - columnWidth) / 2, columnWidth],
        headingToList: 40,
        listToButton: 24,
        buttonToOthers: 24,
      });
    });
  }

  it('lays out the groups and certificates as the design does', async () => {
    const page = await renderCertificates(true);

    const row = [
      'display',
      'flex-wrap',
      'align-items',
      'row-gap',
      'column-gap',
      'padding',
    ];
    const found = inWidth(page, 1280, () => ({
      list: values(page, LIST, ['list-style-type']),
      group: values(page, GROUP, row),
      others: values(page, OTHERS, row),
      groupName: values(page, 'h3', ['flex']),
      names: values(page, NAMES, [
        'flex',
        'min-width',
        'flex-direction',
        'row-gap',
        'list-style-type',
      ]),
      certificate: values(page, CERTIFICATE, [
        'display',
        'flex-wrap',
        'align-items',
        'row-gap',
        'column-gap',
      ]),
      name: values(page, NAME, ['flex', 'min-width']),
      issued: values(page, ISSUED, ['flex']),
    }));

    const expectedRow = [
      'flex',
      'wrap',
      'baseline',
      '12px',
      '64px',
      '24px 0px',
    ];
    expect(found).toEqual({
      list: ['none'],
      group: expectedRow,
      others: expectedRow,
      groupName: ['1 1 240px'],
      names: ['999 1 560px', '0px', 'column', '12px', 'none'],
      certificate: ['flex', 'wrap', 'baseline', '2px', '24px'],
      name: ['999 1 320px', '0px'],
      issued: ['1 1 128px'],
    });
  });

  // At one device pixel for each px the browser rounds 1.5 px down, so the
  // widths are read with the page zoomed to two.
  it('draws 1.5 px lines above each row and below the last of each list', async () => {
    const page = await renderCertificates(true);

    const found = inWidth(page, 1280, () => {
      page.ownerDocument.documentElement.style.zoom = '2';
      return Array.from(
        page.querySelectorAll(`section ul:not(${NAMES}), ${GROUP}, ${OTHERS}`),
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

    const color = rgb(colors.border);
    expect(found).toEqual([
      ['0px', '1.5px', 'none'],
      ...Array(4).fill(['1.5px', '0px', color]),
      ['1.5px', '1.5px', color],
    ]);
  });

  it('draws the name link only as wide as its text', async () => {
    const page = await renderCertificates();

    const found = inWidth(page, 1280, () => {
      const link = Array.from(page.querySelectorAll('a')).find(
        (a) => a.textContent === 'Angular: ciclo de vida',
      )!;
      return {
        extra: Math.round(box(link).width - textBox(link).width),
        narrower: box(link).width < box(link.parentElement!).width / 2,
      };
    });

    expect(found).toEqual({ extra: 0, narrower: true });
  });

  for (const width of [1280, 375]) {
    it(`draws the button at the left, as the design does, at ${width} px`, async () => {
      const page = await renderCertificates();

      const found = inWidth(page, width, () => {
        const button = page.querySelector('button')!;
        const column = box(button.parentElement!);
        const arrow = button.querySelector('svg')!;
        const text = page.ownerDocument.createRange();
        text.selectNodeContents(button.firstChild!);
        return {
          left: box(button).left === column.left,
          narrow: box(button).width < column.width,
          high: box(button).height >= 48,
          style: values(page, 'button', [
            'min-height',
            'padding',
            'border-top-width',
            'border-top-style',
            'border-top-color',
            'border-radius',
            'background-color',
            'column-gap',
          ]),
          arrow: [box(arrow).width, box(arrow).height],
          after: Math.round(
            box(arrow).left - text.getBoundingClientRect().right,
          ),
          line: [styleOf(arrow).strokeWidth, styleOf(arrow).stroke],
        };
      });

      expect(found.after).toBeGreaterThanOrEqual(8);
      expect(found).toEqual({
        left: true,
        narrow: true,
        high: true,
        style: [
          '48px',
          '8px 24px',
          '2px',
          'solid',
          rgb(colors.borderStrong),
          '8px',
          'rgba(0, 0, 0, 0)',
          '8px',
        ],
        arrow: [20, 20],
        after: found.after,
        line: ['2px', rgb(colors.textStrong)],
      });
    });
  }

  it('points the arrow down when closed and up when open', async () => {
    const page = await renderCertificates();
    // How far the middle of the arrow is below its ends.
    const dip = () => {
      const path = page.querySelector<SVGPathElement>('button path')!;
      const length = path.getTotalLength();
      const [start, middle, end] = [0, length / 2, length].map(
        (at) => path.getPointAtLength(at).y,
      );
      expect(start).toBeCloseTo(end, 1);
      return Math.sign(middle - start);
    };
    expect(dip()).toBe(1);

    toggle(page);
    expect(dip()).toBe(-1);

    toggle(page);
    expect(dip()).toBe(1);
  });

  // Edge case: closing with the page scrolled down.
  it('moves nothing from the button up when it opens', async () => {
    const page = await renderCertificates();
    const above = () =>
      Array.from(page.querySelectorAll('h2, button'), (e) => {
        const { top } = e.getBoundingClientRect();
        return top - page.getBoundingClientRect().top;
      });
    document.body.appendChild(page);
    const closed = above();

    toggle(page);

    expect(above()).toEqual(closed);
    page.remove();
  });
});
