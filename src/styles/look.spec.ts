// The builder reads the file as text; `tsconfig` has no setting for the syntax.
// @ts-expect-error TS2823: import attributes, and no types for an HTML file.
import indexHtml from '../index.html' with { loader: 'text' };
import { colors } from './tokens';

// The values approved in `docs/features/visual-identity.md`, "Scope".
const BACKGROUND = 'rgb(3, 13, 16)';
const TEXT = 'rgb(234, 244, 241)';
const STRONG = 'rgb(255, 255, 255)';
const ACCENT = 'rgb(246, 203, 69)';

const FONT = 'Schibsted Grotesk';

// A file of the site, from the test server. Not `fetch`, which the network guard
// blocks.
function servedText(address: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open('GET', address);
    request.onload = () => resolve(request.responseText);
    request.onerror = () => reject(new Error(`Cannot read ${address}`));
    request.send();
  });
}

describe('The look of the page', () => {
  let page: HTMLElement;
  const style = (selector: string) =>
    getComputedStyle(page.querySelector(selector)!);

  beforeEach(() => {
    page = document.createElement('div');
    page.innerHTML = `<h1>a</h1><h2>a</h2><h3>a</h3><h4>a</h4>
      <p>texto <a href="#x">link</a></p><select><option>a</option></select>`;
    document.body.appendChild(page);
  });

  afterEach(() => page.remove());

  it('has the dark background and the light text, in a dark color scheme', () => {
    const body = getComputedStyle(document.body);

    expect(body.backgroundColor).toBe(BACKGROUND);
    expect(body.color).toBe(TEXT);
    expect(getComputedStyle(document.documentElement).colorScheme).toBe('dark');
  });

  it('writes headings white, heavy and tightly spaced', () => {
    for (const heading of ['h1', 'h2', 'h3', 'h4']) {
      const computed = style(heading);

      expect(computed.color).withContext(heading).toBe(STRONG);
      expect(Number(computed.fontWeight))
        .withContext(heading)
        .toBeGreaterThanOrEqual(800);
      expect(parseFloat(computed.letterSpacing))
        .withContext(heading)
        .toBeLessThan(0);
    }
  });

  it('writes a link inside a text yellow and underlined', () => {
    expect(style('a').color).toBe(ACCENT);
    expect(style('a').textDecorationLine).toBe('underline');
  });

  it('shows a 3 px yellow outline, 3 px away, on what has keyboard focus', () => {
    const link = page.querySelector('a')!;

    link.focus();

    expect(link.matches(':focus-visible')).toBeTrue();
    expect(style('a').outline).toBe(`3px solid ${ACCENT}`);
    expect(style('a').outlineOffset).toBe('3px');
  });

  it('gives every color of the token file to the styles as a variable', () => {
    const root = getComputedStyle(document.documentElement);

    for (const [name, value] of Object.entries(colors)) {
      const variable = `--color-${name.replace(/[A-Z]/g, '-$&').toLowerCase()}`;

      expect(root.getPropertyValue(variable)).withContext(variable).toBe(value);
    }
  });
});

describe('The text font', () => {
  const faces = () =>
    Array.from(document.styleSheets)
      .flatMap((sheet) => Array.from(sheet.cssRules))
      .filter((rule) => rule instanceof CSSFontFaceRule)
      .map((rule) => (rule as CSSFontFaceRule).style)
      .filter((face) => face.getPropertyValue('font-family').includes(FONT));

  it('is asked for first, then the system font', () => {
    expect(getComputedStyle(document.body).fontFamily).toBe(
      `"${FONT}", system-ui, sans-serif`,
    );
  });

  it('loads ã, ç, é and æ from the files served by the site', async () => {
    const loaded = await document.fonts.load(`700 16px "${FONT}"`, 'ãçéæ');

    expect(loaded.length).toBeGreaterThan(0);
    expect(loaded.every((face) => face.status === 'loaded')).toBeTrue();
    for (const face of faces()) {
      expect(face.getPropertyValue('src')).toMatch(
        /^url\("\/assets\/fonts\/schibsted-grotesk\/[\w-]+\.woff2"\)/,
      );
    }
  });

  it('lets text show in the system font while its files load or if they fail', () => {
    expect(faces().length).toBe(2);
    for (const face of faces()) {
      expect(face.getPropertyValue('font-display')).toBe('swap');
    }
  });

  it('serves its SIL Open Font License next to its files', async () => {
    const license = await servedText('/assets/fonts/schibsted-grotesk/OFL.txt');

    expect(license).toContain('SIL OPEN FONT LICENSE Version 1.1');
    expect(license).toContain('Schibsted');
  });
});

describe('index.html', () => {
  const links = (rel: string) =>
    Array.from(
      new DOMParser()
        .parseFromString(indexHtml, 'text/html')
        .querySelectorAll(`link[rel="${rel}"]`),
    ).map((link) => link.getAttribute('href')!);

  it('asks Google for the icon font only, and for no text font', () => {
    const sheets = links('stylesheet');

    expect(sheets.length).toBe(1);
    expect(sheets[0]).toContain('family=Material+Symbols+Outlined');
    expect(indexHtml).not.toMatch(/Epilogue|Poppins|Rubik|Schibsted/);
  });

  it('names the two new favicon files', () => {
    expect(links('icon')).toEqual([
      'favicon.ico',
      'assets/images/deep-mark.svg',
    ]);
  });
});

// Karma answers `/favicon.ico` with its own icon, so `angular.json` also gives
// the tests the site's file under `/site-icon/`.
describe('The favicon files', () => {
  // The color of one point of an image, given on a 96 x 96 grid.
  async function colorAt(source: string, x: number, y: number) {
    const image = new Image();
    image.src = source;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 96;
    const context = canvas.getContext('2d')!;
    context.drawImage(image, 0, 0, 96, 96);
    return Array.from(context.getImageData(x, y, 1, 1).data.slice(0, 3));
  }

  for (const source of [
    '/site-icon/favicon.ico',
    '/assets/images/deep-mark.svg',
  ]) {
    it(`draws ${source} as a dark head on a yellow square`, async () => {
      const square = await colorAt(source, 8, 48);
      const head = await colorAt(source, 48, 24);

      [246, 203, 69].forEach((value, i) =>
        expect(Math.abs(square[i] - value)).toBeLessThan(12),
      );
      [6, 31, 36].forEach((value, i) =>
        expect(Math.abs(head[i] - value)).toBeLessThan(12),
      );
    });
  }
});
