// The `resume-experience` Brief, criteria 1 to 3 and its edge case about the
// query string and fragment. Layout and motion are in the `.layout` spec.
import { mountApp } from '../../../../../testing/mount-app';
import { restoreDocument } from '../../../../../testing/restore-document';
import {
  allTexts,
  ENGLISH,
  PORTUGUESE,
} from '../../../../../testing/resume-experience-expected';

const SECTION = 'app-cv-experience';
const CONTENTS = 'app-header + div';
// Also translated; found by position, so that a missing `lang` fails.
const SUMMARY = 'app-cv-summary > section:first-child';
const SKILLS = 'app-cv-skills';
const EDUCATION = 'app-cv-education';
const CERTIFICATES = 'app-cv-certificates';
// Their links have their own language, checked in their specs.
const OWN_LINKS = `${EDUCATION} a, ${CERTIFICATES} a`;

describe('Résumé experience on the site', () => {
  restoreDocument();
  const site = mountApp();

  const section = () => site.app.querySelector<HTMLElement>(SECTION)!;
  const outer = () => section().firstElementChild!;
  const all = (selector: string) =>
    Array.from(section().querySelectorAll<HTMLElement>(selector));
  const textsIn = (parent: Element, selector: string) =>
    Array.from(parent.querySelectorAll(selector), (e) => e.textContent!.trim());

  for (const expected of [ENGLISH, PORTUGUESE]) {
    const { address, lang } = expected;

    // Criterion 1: texts.
    it(`shows the approved texts, in order, when ${address} is opened directly`, async () => {
      await site.open(address);

      expect(site.textsOf(SECTION)).toEqual(allTexts(expected));
    });

    it(`is between the summary and the education at ${address}`, async () => {
      await site.open(address);
      const block = section().parentElement!;

      expect(
        block.previousElementSibling!.querySelector('app-cv-summary'),
      ).not.toBeNull();
      expect(
        block.nextElementSibling!.querySelector('app-cv-education'),
      ).not.toBeNull();
    });

    it(`has no image at ${address}`, async () => {
      await site.open(address);

      expect(all('img, svg, picture, canvas, i').length).toBe(0);
      const pictured = all('*').filter(
        (e) => getComputedStyle(e).backgroundImage !== 'none',
      );
      expect(pictured).toEqual([]);
    });

    // Criterion 2: structure, with no control.
    it(`has one h2, then one ordered list of six items, at ${address}`, async () => {
      await site.open(address);

      const found = all('h1, h2, h3, h4, h5, h6, [role="heading"], ol');
      expect(found.map((e) => e.tagName)).toEqual([
        'H2',
        'OL',
        ...Array(6).fill('H3'),
      ]);
      expect(found[0].textContent!.trim()).toBe(expected.heading);
      expect(Array.from(found[1].children, (item) => item.tagName)).toEqual(
        Array(6).fill('LI'),
      );
    });

    it(`gives each job its period, company, title, three things and technologies, in that order, at ${address}`, async () => {
      await site.open(address);

      const found = all('ol > li').map((item) => {
        const parts = Array.from(item.querySelectorAll('h3, ul'));
        const [, did, technologies] = parts;
        const walker = document.createTreeWalker(item, NodeFilter.SHOW_TEXT);
        const texts: string[] = [];
        while (walker.nextNode()) {
          const text = walker.currentNode.textContent!.trim();
          if (text) texts.push(text);
        }
        return {
          parts: parts.map((part) => part.tagName),
          start: texts.slice(0, 2),
          title: textsIn(item, 'h3'),
          did: textsIn(did, 'li'),
          technologies: textsIn(technologies, 'li'),
        };
      });

      expect(found).toEqual(
        expected.jobs.map((job) => ({
          parts: ['H3', 'UL', 'UL'],
          start: [job.period, job.company],
          title: [job.title],
          did: job.did,
          technologies: job.technologies,
        })),
      );
    });

    it(`has no link, button or other Tab stop at ${address}`, async () => {
      await site.open(address);

      expect(all('*').filter((e) => e.tabIndex >= 0)).toEqual([]);
      expect(
        all('a, button, [role="link"], [role="button"], app-button').length,
      ).toBe(0);
    });

    // Criterion 3: language marking.
    it(`marks itself once, on its outer element, as ${lang} at ${address}`, async () => {
      await site.open(address);

      expect(all('[lang]')).toEqual([outer() as HTMLElement]);
      expect(outer().getAttribute('lang')).toBe(lang);
    });

    it(`has ${lang} around its texts and en around the other contents at ${address}`, async () => {
      await site.open(address);

      const summary = site.app.querySelector(SUMMARY)!;
      const skills = site.app.querySelector(SKILLS)!;
      const education = site.app.querySelector(EDUCATION)!;
      const certificates = site.app.querySelector(CERTIFICATES)!;
      const translated = [section(), summary, skills, education, certificates];
      let outside = 0;
      for (const node of site.textNodes(CONTENTS)) {
        if (node.parentElement!.closest(OWN_LINKS)) continue;
        const inside = translated.some((part) => part.contains(node));
        if (!inside) outside++;
        expect(node.parentElement!.closest('[lang]')!.getAttribute('lang'))
          .withContext(node.data.trim())
          .toBe(inside ? lang : 'en');
      }
      expect(outside).toBeGreaterThan(0);
    });
  }

  for (const [from, to] of [
    [ENGLISH, PORTUGUESE],
    [PORTUGUESE, ENGLISH],
  ]) {
    it(`changes texts and language from ${from.address} to ${to.address} without a reload`, async () => {
      await site.open(from.address);

      await site.open(to.address);

      expect(site.textsOf(SECTION)).toEqual(allTexts(to));
      expect(outer().getAttribute('lang')).toBe(to.lang);
    });
  }

  for (const [address, expected] of [
    ['/resume?x=1', ENGLISH],
    ['/pt/resume#top', PORTUGUESE],
  ] as const) {
    it(`ignores the query string or fragment of ${address}`, async () => {
      await site.open(address);

      expect(site.textsOf(SECTION)).toEqual(allTexts(expected));
    });
  }
});
