// The `resume-certificates` Brief: the edge cases of its certificates about the
// width of the screen and text at 200%.
import {
  box,
  enlarged,
  inWidth,
  overflowOf,
  values,
} from '../../../../../testing/layout';
import { renderCertificates } from '../../../../../testing/render-certificates';

const CERTIFICATE = 'h3 + ul > li';
const ISSUED = 'h3 + ul > li > :last-child';

describe('Résumé certificates at each width', () => {
  // Side by side from about 960 px.
  for (const [width, beside] of [
    [1280, true],
    [980, true],
    [940, false],
    [768, false],
    [375, false],
    [320, false],
  ] as const) {
    it(`puts the certificates ${beside ? 'beside' : 'below'} their group's name at ${width} px`, async () => {
      const page = await renderCertificates(true);

      const found = inWidth(page, width, () => ({
        overflow: overflowOf(page),
        groups: Array.from(page.querySelectorAll('h3'), (heading) => {
          const name = box(heading);
          const names = box(heading.nextElementSibling!);
          return beside
            ? names.left > name.right && names.top < name.bottom
            : names.top >= name.bottom && names.left === name.left;
        }),
      }));

      expect(found).toEqual({ overflow: 0, groups: Array(5).fill(true) });
    });
  }

  // Issuer and year are beside the name from about 525 px.
  for (const [width, beside] of [
    [1280, true],
    [560, true],
    [500, false],
    [375, false],
    [320, false],
  ] as const) {
    it(`puts issuer and year ${beside ? 'beside' : 'below'} each name at ${width} px`, async () => {
      const page = await renderCertificates(true);

      const found = inWidth(page, width, () =>
        Array.from(page.querySelectorAll(CERTIFICATE), (item) => {
          const [name, issued] = Array.from(item.children, box);
          return beside
            ? issued.left >= name.right && issued.top < name.bottom
            : issued.top >= name.bottom && issued.left === name.left;
        }),
      );

      expect(found).toEqual(Array(23).fill(true));
    });
  }

  for (const [width, wrap] of [
    [320, 'anywhere'],
    [600, 'anywhere'],
    [601, 'normal'],
  ] as const) {
    it(`has overflow-wrap ${wrap} at ${width} px`, async () => {
      const page = await renderCertificates();

      const found = inWidth(page, width, () =>
        ['h2', 'h3', 'a', ISSUED, 'button'].map(
          (selector) => values(page, selector, ['overflow-wrap'])[0],
        ),
      );

      expect(found).toEqual(Array(5).fill(wrap));
    });
  }

  // Edge case: text at 200%. The button grows and nothing is cut.
  for (const language of ['en', 'pt-BR'] as const) {
    for (const width of [1280, 768, 375, 320]) {
      it(`neither cuts, overlaps nor scrolls sideways with text at 200% at ${width} px in ${language}`, async () => {
        const page = await renderCertificates(true, language);

        const found = inWidth(page, width, () => {
          const result = enlarged(page, width, `h2, h3, a, ${ISSUED}, button`);
          const button = page.querySelector('button')!;
          const inside = Array.from(button.childNodes).every((node) => {
            const range = page.ownerDocument.createRange();
            range.selectNode(node);
            const rect = range.getBoundingClientRect();
            const outer = box(button);
            return (
              rect.width === 0 ||
              (rect.left >= outer.left &&
                rect.right <= outer.right &&
                rect.top >= outer.top &&
                rect.bottom <= outer.bottom)
            );
          });
          return { ...result, inside };
        });

        // The heading, 5 group names, 23 names with issuer, and the button.
        expect(found).toEqual({
          texts: 53,
          outside: [],
          covering: [],
          overflow: 0,
          inside: true,
        });
      });
    }
  }
});
