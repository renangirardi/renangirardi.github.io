// The `home-approach` Brief, criteria 1 to 4 and its edge cases. The texts are
// written here as the Brief's table has them, never read from the application.
import { TestBed } from '@angular/core/testing';

import { HomepageApproachComponent } from './homepage-approach.component';
import { mountApp } from '../../../../../testing/mount-app';
import { inNarrowFrame } from '../../../../../testing/narrow-frame';
import { restoreDocument } from '../../../../../testing/restore-document';

const SECTION = 'app-homepage-approach';

const ENGLISH = {
  address: '/',
  lang: 'en',
  alt: 'Portrait of Renan Girardi',
  headings: ['Business first, then code', 'AI agents, with me in charge'],
  texts: [
    'Business first, then code',
    'I studied business, ran two companies and trained in product design before becoming a software engineer. That helps me connect code to what users and the business need.',
    'AI agents, with me in charge',
    'I build with AI agents as part of my daily work. I plan the work, review the code and answer for the result.',
  ],
};

const PORTUGUESE: typeof ENGLISH = {
  address: '/pt',
  lang: 'pt-BR',
  alt: 'Retrato de Renan Girardi',
  headings: [
    'Primeiro o negócio, depois o código',
    'Agentes de IA, comigo no comando',
  ],
  texts: [
    'Primeiro o negócio, depois o código',
    'Estudei administração, tive duas empresas e passei por design de produto antes de ser engenheiro de software. Isso me ajuda a ligar o código ao que o usuário e o negócio precisam.',
    'Agentes de IA, comigo no comando',
    'Desenvolvo com agentes de IA no dia a dia. Eu planejo o trabalho, reviso o código e respondo pelo resultado.',
  ],
};

describe('Home approach on the site', () => {
  restoreDocument();
  const site = mountApp();

  const section = () => site.app.querySelector<HTMLElement>(SECTION)!;
  const texts = () => site.textsOf(SECTION);
  const alt = () => section().querySelector('img')!.getAttribute('alt');
  const langAround = (element: Element) =>
    element.closest('[lang]')!.getAttribute('lang');

  for (const expected of [ENGLISH, PORTUGUESE]) {
    const { address, lang } = expected;

    // Criterion 1: texts.
    it(`comes between the projects and the experience at ${address}`, async () => {
      await site.open(address);

      expect(section().previousElementSibling).toBe(
        site.app.querySelector('app-homepage-projects'),
      );
      expect(section().nextElementSibling).toBe(
        site.app.querySelector('app-homepage-experience'),
      );
    });

    it(`shows the approved texts, in order, when ${address} is opened directly`, async () => {
      await site.open(address);

      expect(texts()).toEqual(expected.texts);
    });

    it(`has no headings but two h2 at ${address}`, async () => {
      await site.open(address);

      const headings = section().querySelectorAll(
        'h1, h2, h3, h4, h5, h6, [role="heading"]',
      );
      expect(
        Array.from(headings, (h) => [h.tagName, h.textContent!.trim()]),
      ).toEqual(expected.headings.map((text) => ['H2', text]));
    });

    it(`no longer shows the old sections' texts at ${address}`, async () => {
      await site.open(address);

      for (const old of [
        'Here I am',
        'Front-end developer',
        'new father',
        'AI enthusiast',
        'Learn more about me',
      ]) {
        expect(site.app.textContent).not.toContain(old);
      }
    });

    // Criterion 2: no control. An element with no Tab stop of its own could
    // still be one by its role.
    it(`has no link, button or other Tab stop at ${address}`, async () => {
      await site.open(address);

      const all = Array.from(section().querySelectorAll<HTMLElement>('*'));
      expect(all.filter((element) => element.tabIndex >= 0)).toEqual([]);
      expect(
        section().querySelectorAll(
          'a, button, [role="link"], [role="button"], app-button',
        ).length,
      ).toBe(0);
    });

    // Criterion 3: language marking.
    it(`marks its texts and portrait once as ${lang} at ${address}, and the experience as ${lang}`, async () => {
      await site.open(address);

      const marked = Array.from(section().querySelectorAll('[lang]'));
      expect(marked).toEqual([section().firstElementChild!]);
      expect(marked[0].getAttribute('lang')).toBe(lang);
      for (const node of site.textNodes(SECTION)) {
        expect(langAround(node.parentElement!)).toBe(lang);
      }
      expect(langAround(section().querySelector('img')!)).toBe(lang);
      for (const node of site.textNodes('app-homepage-experience')) {
        expect(langAround(node.parentElement!))
          .withContext(node.data.trim())
          .toBe(lang);
      }
    });

    // Criterion 4: the portrait's alternative text.
    it(`names the portrait in the language of ${address}`, async () => {
      await site.open(address);

      expect(alt()).toBe(expected.alt);
    });
  }

  for (const [from, to] of [
    [ENGLISH, PORTUGUESE],
    [PORTUGUESE, ENGLISH],
  ]) {
    it(`changes its texts, name and language from ${from.address} to ${to.address} without a reload`, async () => {
      await site.open(from.address);

      await site.open(to.address);

      expect(texts()).toEqual(to.texts);
      expect(alt()).toBe(to.alt);
      expect(section().firstElementChild!.getAttribute('lang')).toBe(to.lang);
    });
  }

  for (const address of ['/?x=1', '/pt#top']) {
    it(`ignores the query string or fragment of ${address}`, async () => {
      const expected = address.startsWith('/pt') ? PORTUGUESE : ENGLISH;

      await site.open(address);

      expect(texts()).toEqual(expected.texts);
    });
  }
});

// Criterion 4 and the edge cases about layout.
describe('Home approach portrait and layout', () => {
  let page: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomepageApproachComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(HomepageApproachComponent);
    fixture.detectChanges();
    page = fixture.nativeElement;
  });

  const image = () => page.querySelector('img')!;
  const portrait = () => image().parentElement!;
  const headings = () => Array.from(page.querySelectorAll('h2'));
  const parts = () => headings().map((heading) => heading.parentElement!);
  const box = (element: Element) => element.getBoundingClientRect();

  it('declares the dimensions of the portrait and loads it lazily', () => {
    expect(image().getAttribute('width')).toBe('400');
    expect(image().getAttribute('height')).toBe('496');
    expect(image().getAttribute('loading')).toBe('lazy');
  });

  it("loads the portrait from the site's own address and keeps its proportions", async () => {
    // Rejects if the file is not served or is not an image.
    await image().decode();

    expect(new URL(image().src).origin).toBe(location.origin);
    expect(image().naturalWidth).toBe(400);
    expect(image().naturalHeight).toBe(496);
    expect(image().offsetWidth).toBe(200);
    expect(image().offsetHeight).toBe(248);
  });

  it('has no fade-in, CSS animation or transition', () => {
    const all = [page, ...Array.from(page.querySelectorAll('*'))];
    const moving = all.flatMap((element) =>
      [undefined, '::before', '::after']
        .map((pseudo) => getComputedStyle(element, pseudo))
        .filter(
          (style) =>
            style.animationName !== 'none' || style.transitionDuration !== '0s',
        )
        .map(() => element.className || element.tagName),
    );

    expect(moving).toEqual([]);
    expect(page.querySelector('.fade-in, [appFadeIn]')).toBeNull();
  });

  it("keeps the design's sizes over the global ones", () => {
    const frame = inNarrowFrame(page);

    const heading = frame.window.getComputedStyle(headings()[0]);
    const text = frame.window.getComputedStyle(page.querySelector('p')!);
    const sizes = [heading.fontSize, text.fontSize, text.lineHeight];
    const width = image().offsetWidth;
    frame.remove();

    expect(sizes).toEqual(['26px', '18px', '27.9px']);
    expect(width).toBe(200);
  });

  const broken = [
    ['has not arrived', null],
    ['fails to load', 'data:image/webp;base64,AAAA'],
  ] as const;
  for (const [state, source] of broken) {
    it(`keeps the frame's size and the texts in place when the portrait ${state}`, async () => {
      const frame = inNarrowFrame(page);
      await image().decode();
      const places = () =>
        [portrait(), ...parts()].map((element) => {
          const { x, y, width, height } = box(element);
          return [x, y, width, height];
        });
      const before = places();

      if (source === null) {
        image().removeAttribute('src');
      } else {
        const failed = new Promise((resolve) => (image().onerror = resolve));
        image().src = source;
        await failed;
      }
      const after = places();
      frame.remove();

      expect(before[0].slice(2)).toEqual([200, 236]);
      expect(after).toEqual(before);
    });
  }

  // Lays the section out in a document of the given width. `below` says, for
  // the first and second text, whether it starts under everything before it.
  function layOut(width: number) {
    const frame = inNarrowFrame(page);
    (frame.window.frameElement as HTMLElement).style.width = `${width}px`;
    const root = frame.window.document.documentElement;
    const [first, second] = parts();
    const result = {
      below: [
        box(first).top >= box(portrait()).bottom,
        box(second).top >= Math.max(box(portrait()).bottom, box(first).bottom),
      ],
      overflow: root.scrollWidth - root.clientWidth,
      portrait: [box(portrait()).width, box(portrait()).height],
    };
    frame.remove();
    return result;
  }

  const layouts = [
    ['puts the portrait and both texts side by side', 1280, [false, false]],
    ['puts the second text below the other two', 768, [false, true]],
    ['stacks the portrait and both texts', 375, [true, true]],
    ['stacks the portrait and both texts', 320, [true, true]],
  ] as const;
  for (const [what, width, below] of layouts) {
    it(`${what} at ${width} px, with nothing wider than the screen`, () => {
      const result = layOut(width);

      expect(result.below).toEqual([...below]);
      expect(result.overflow).toBe(0);
      expect(result.portrait).toEqual([200, 236]);
    });
  }
});
