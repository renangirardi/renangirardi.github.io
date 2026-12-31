import { colors, print } from './tokens';

type Rgba = [number, number, number, number];
type Name = keyof typeof colors;

const WHITE: Rgba = [255, 255, 255, 1];

function parse(color: string): Rgba {
  if (color.startsWith('#')) {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
    return [r, g, b, 1];
  }
  const [r, g, b, a = 1] = color.match(/[\d.]+/g)!.map(Number);
  return [r, g, b, a];
}

function over(top: Rgba, under: Rgba): Rgba {
  const mix = (i: number) => top[i] * top[3] + under[i] * (1 - top[3]);
  return [mix(0), mix(1), mix(2), 1];
}

function luminance(color: Rgba): number {
  const [r, g, b] = color.slice(0, 3).map((value) => {
    const c = value / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// The WCAG ratio. A see-through background is laid over white, the worst case
// behind light text on an image.
function ratio(front: string, back: string): number {
  const under = over(parse(back), WHITE);
  const a = luminance(over(parse(front), under));
  const b = luminance(under);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

const texts: Name[] = ['text', 'textStrong', 'textSoft', 'textMuted'];
const accents: Name[] = ['primary', 'primaryHover'];
const pages: Name[] = [
  'background',
  'surface',
  'surfaceRaised',
  'surfaceWarm',
  'footer',
];
const edges: Name[] = ['borderStrong', 'borderControl', 'primary'];

// [front, back, minimum, where the site uses it]
type Row = [Name, Name, number, string];

const across = (
  fronts: Name[],
  backs: Name[],
  minimum: number,
  use: string,
): Row[] =>
  fronts.flatMap((front) =>
    backs.map((back): Row => [front, back, minimum, use]),
  );

const rows: Row[] = [
  ...across(texts, pages, 4.5, 'text'),
  ...across(accents, pages, 4.5, 'accent text and links'),
  ...across(['onPrimary'], accents, 4.5, 'primary button'),
  ...across(edges, pages, 3, 'control border or focus outline'),
  ...across(['textStrong', 'primary'], ['imageOverlay'], 4.5, 'project card'),
  ...across(
    ['textStrong', 'primary'],
    ['controlBackdrop'],
    3,
    'slider arrows and gallery close button',
  ),
  ...across(['textMuted', 'textStrong'], ['controlBackdrop'], 3, 'slider dots'),
  ...across(edges, ['modalBackdrop'], 3, 'around the enlarged image'),
  ...across(['text'], ['modalBackdrop'], 4.5, 'caption of the enlarged image'),
];

describe('Contrast of the color pairs in the token file', () => {
  for (const [front, back, minimum, use] of rows) {
    it(`gives ${front} on ${back} at least ${minimum}:1 (${use})`, () => {
      expect(ratio(colors[front], colors[back])).toBeGreaterThanOrEqual(
        minimum,
      );
    });
  }

  // The résumé PDF is on white paper (`resume-pdf` Brief, "Look of the PDF").
  for (const [name, color] of [
    ['ink', colors.onPrimary],
    ['soft', print.soft],
    ['link', print.link],
  ]) {
    it(`gives the PDF's ${name} on white at least 4.5:1`, () => {
      expect(ratio(color, '#ffffff')).toBeGreaterThanOrEqual(4.5);
    });
  }

  it('computes 21:1 for black on white and 1:1 for a color on itself', () => {
    expect(ratio('#000000', '#ffffff')).toBeCloseTo(21, 5);
    expect(ratio('#14363b', '#14363b')).toBe(1);
  });

  it('keeps the divider too faint to be the edge of a control', () => {
    expect(ratio(colors.border, colors.background)).toBeLessThan(3);
  });
});
