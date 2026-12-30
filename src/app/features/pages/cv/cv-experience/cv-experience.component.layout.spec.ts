// The `resume-experience` Brief: no motion (criterion 3), the values of its
// "Look" table over the global styles, and its edge cases about layout.
import { TestBed } from '@angular/core/testing';

import { colors } from '../../../../../styles/tokens';
import { CvExperienceComponent } from './cv-experience.component';
import { LanguageService } from '../../../../core/services/language.service';
import { inNarrowFrame } from '../../../../../testing/narrow-frame';

async function render(language: 'en' | 'pt-BR' = 'en'): Promise<HTMLElement> {
  spyOnProperty(LanguageService.prototype, 'current').and.returnValue(language);
  await TestBed.configureTestingModule({
    imports: [CvExperienceComponent],
  }).compileComponents();
  const fixture = TestBed.createComponent(CvExperienceComponent);
  fixture.detectChanges();
  return fixture.nativeElement;
}

// Lays the section out in a document of the given width, tall enough to have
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

const TEXT = ['font-size', 'line-height', 'font-weight', 'color'];

describe('Résumé experience motion and layout', () => {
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
  const headings = [
    [1280, '52px', '54.6px'],
    [900, '39.6px', '41.58px'],
    [375, '32px', '33.6px'],
  ] as const;
  for (const [width, size, line] of headings) {
    it(`keeps the design's text styles over the global ones at ${width} px`, async () => {
      const page = await render();

      const found = inWidth(page, width, () => ({
        heading: values(page, 'h2', TEXT),
        period: values(page, 'ol > li > div > :first-child', TEXT),
        company: values(page, 'ol > li > div > :last-child', TEXT),
        title: values(page, 'h3', TEXT),
        did: values(page, 'h3 + ul > li', TEXT),
        technology: values(page, 'h3 + ul + ul > li', [
          'font-size',
          'font-weight',
          'color',
        ]),
      }));

      const muted = ['16px', '24px', '400', rgb(colors.textMuted)];
      expect(found).toEqual({
        heading: [size, line, '800', rgb(colors.textStrong)],
        period: muted,
        company: muted,
        title: ['22px', '27.5px', '700', rgb(colors.text)],
        did: ['17px', '26.35px', '400', rgb(colors.text)],
        technology: ['14px', '500', rgb(colors.text)],
      });
    });
  }

  for (const [width, sides] of [
    [1280, '64px'],
    [375, '20px'],
  ] as const) {
    it(`keeps the design's spacing and markers at ${width} px`, async () => {
      const page = await render();

      const found = inWidth(page, width, () => ({
        section: values(page, 'section', ['padding']),
        column: values(page, 'section > div', ['max-width', 'row-gap']),
        list: values(page, 'ol', ['list-style-type']),
        job: values(page, 'ol > li', ['padding', 'row-gap', 'column-gap']),
        when: values(page, 'ol > li > div', ['row-gap']),
        body: values(page, 'ol > li > div + div', ['row-gap']),
        did: values(page, 'h3 + ul', [
          'list-style-type',
          'padding-left',
          'row-gap',
        ]),
        tags: values(page, 'h3 + ul + ul', [
          'list-style-type',
          'margin-top',
          'row-gap',
          'column-gap',
        ]),
        tag: values(page, 'h3 + ul + ul > li', [
          'padding',
          'border-top-style',
          'border-top-color',
          'border-radius',
        ]),
      }));

      expect(found).toEqual({
        section: [`96px ${sides} 104px`],
        column: ['1200px', '40px'],
        list: ['none'],
        job: ['32px 0px', '12px', '64px'],
        when: ['4px'],
        body: ['14px'],
        did: ['disc', '20px', '8px'],
        tags: ['none', '4px', '8px', '8px'],
        tag: ['5px 12px', 'solid', rgb(colors.borderStrong), '6px'],
      });
    });
  }

  it('draws a line above each job and below the last', async () => {
    const page = await render();

    const lines = Array.from(page.querySelectorAll('ol, ol > li'), (e) => {
      const style = getComputedStyle(e);
      return [style.borderTopStyle, style.borderBottomStyle];
    });

    expect(lines).toEqual([
      ['none', 'solid'],
      ...Array(6).fill(['solid', 'none']),
    ]);
    const item = page.querySelector('ol > li')!;
    expect(getComputedStyle(item).borderTopColor).toBe(rgb(colors.border));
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
    it(`puts the job title ${beside ? 'beside' : 'below'} the period and company at ${width} px`, async () => {
      const page = await render();

      const found = inWidth(page, width, () => ({
        overflow: overflowOf(page),
        jobs: Array.from(page.querySelectorAll('ol > li'), (item) => {
          const [when, body] = Array.from(item.children, box);
          return beside
            ? body.left > when.right && body.top === when.top
            : body.top >= when.bottom && body.left === when.left;
        }),
      }));

      expect(found).toEqual({ overflow: 0, jobs: Array(6).fill(true) });
    });
  }

  // Edge case: text at 200%. Every text doubles from its own size.
  for (const language of ['en', 'pt-BR'] as const) {
    for (const width of [1280, 768, 375, 320]) {
      it(`neither cuts, overlaps nor scrolls sideways with text at 200% at ${width} px in ${language}`, async () => {
        const page = await render(language);

        const found = inWidth(page, width, () => {
          const texts = Array.from(
            page.querySelectorAll<HTMLElement>('h2, span, h3, li'),
          ).filter((e) => !e.querySelector('span, h3, li'));
          const sizes = texts.map((e) => parseFloat(styleOf(e).fontSize));
          texts.forEach((e, i) => (e.style.fontSize = `${2 * sizes[i]}px`));
          const drawn = texts.map((element) => {
            const range = page.ownerDocument.createRange();
            range.selectNodeContents(element);
            return { element, rect: range.getBoundingClientRect() };
          });
          const own = drawn.filter(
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
          return {
            outside: own.map(({ element }) => element.textContent!.trim()),
            covering: covering.map(({ element }) =>
              element.textContent!.trim(),
            ),
            overflow: overflowOf(page),
          };
        });

        expect(found).toEqual({ outside: [], covering: [], overflow: 0 });
      });
    }

    it(`never splits "e‑commerce" or "e‑mail" across lines, up to 200%, in ${language}`, async () => {
      const page = await render(language);

      const split: string[] = [];
      let seen = 0;
      inWidth(page, 320, () => {
        const items = Array.from(
          page.querySelectorAll<HTMLElement>('h3+ul li'),
        );
        for (const scale of [1, 2]) {
          for (const item of items) {
            item.style.fontSize = `${17 * scale}px`;
            const node = Array.from(item.childNodes).find(
              (child) => child.nodeType === Node.TEXT_NODE,
            ) as Text;
            for (const match of node.data.matchAll(/e\u2011(commerce|mail)/g)) {
              const range = page.ownerDocument.createRange();
              range.setStart(node, match.index);
              range.setEnd(node, match.index + match[0].length);
              const lines = Array.from(range.getClientRects(), (r) =>
                Math.round(r.top / (10 * scale)),
              );
              seen++;
              if (Math.max(...lines) - Math.min(...lines) > 1) {
                split.push(`${match[0]} at ${scale}00%`);
              }
            }
          }
        }
      });

      expect(seen).toBeGreaterThan(0);
      expect(split).toEqual([]);
    });
  }
});
