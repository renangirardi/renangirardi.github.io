// The `home-projects` Brief, criterion 4: images and motion. The texts are
// written here as the Brief's table has them, never read from the application.
import { mountApp } from '../../../../../testing/mount-app';
import { restoreDocument } from '../../../../../testing/restore-document';

const ENGLISH = {
  address: '/',
  drawing: 'Two versions of the same product page, A and B',
  alternatives: [
    'Storva workout screen with two of three bench press sets done',
    'Shopping list sorted by aisle',
    'Editing a shopping list',
    'Sticker Story screens: login, activities and sticker collection',
  ],
};

const PORTUGUESE: typeof ENGLISH = {
  address: '/pt',
  drawing: 'Duas versões da mesma página de produto, A e B',
  alternatives: [
    'Tela de treino do Storva com duas de três séries de supino feitas',
    'Lista de compras ordenada por corredor',
    'Edição de uma lista de compras',
    'Telas do Sticker Story: login, atividades e coleção de figurinhas',
  ],
};

// File, width and height, in the order of the page.
const IMAGES: [string, number, number][] = [
  ['storva-workout.png', 780, 1600],
  ['pantry-planner-shopping.png', 408, 836],
  ['pantry-planner-list.png', 408, 836],
  ['portfolio-sticker-story.png', 500, 500],
];

describe('Home projects, criterion 4: images and motion', () => {
  restoreDocument();
  const site = mountApp();
  const section = () =>
    site.app.querySelector<HTMLElement>('app-homepage-projects')!;
  const all = <T extends Element = HTMLElement>(selector: string) =>
    Array.from(section().querySelectorAll<T>(selector));
  const images = () => all<HTMLImageElement>('img');
  const drawing = () => section().querySelector<HTMLElement>('[role="img"]')!;

  // Loads the images now, wherever the test window is scrolled.
  async function loadImages(): Promise<void> {
    for (const image of images()) {
      image.loading = 'eager';
    }
    // Rejects if a file is not served or is not an image.
    await Promise.all(images().map((image) => image.decode()));
  }

  for (const expected of [ENGLISH, PORTUGUESE]) {
    const { address } = expected;

    it(`asks for four lazy images with their dimensions and alternative texts at ${address}`, async () => {
      await site.open(address);

      expect(
        images().map((image) =>
          ['src', 'alt', 'width', 'height', 'loading'].map((name) =>
            image.getAttribute(name),
          ),
        ),
      ).toEqual(
        IMAGES.map(([file, width, height], index) => [
          `assets/images/homepage/${file}`,
          expected.alternatives[index],
          `${width}`,
          `${height}`,
          'lazy',
        ]),
      );
    });

    it(`labels the A/B drawing and hides its contents at ${address}`, async () => {
      await site.open(address);

      const found = drawing();
      expect(found.getAttribute('aria-label')).toBe(expected.drawing);
      expect(found.textContent!.replace(/\s/g, '')).toBe('AB');
      expect(
        Array.from(found.children, (child) =>
          child.getAttribute('aria-hidden'),
        ),
      ).toEqual(['true', 'true']);
    });
  }

  for (const [from, to] of [
    [ENGLISH, PORTUGUESE],
    [PORTUGUESE, ENGLISH],
  ]) {
    it(`changes its alternative texts and label from ${from.address} to ${to.address} without a reload`, async () => {
      await site.open(from.address);

      await site.open(to.address);

      expect(images().map((image) => image.alt)).toEqual(to.alternatives);
      expect(drawing().getAttribute('aria-label')).toBe(to.drawing);
    });
  }

  it("loads each image from the site's own address, in its declared proportions", async () => {
    await site.open('/');

    await loadImages();

    images().forEach((image, index) => {
      const [file, width, height] = IMAGES[index];
      expect(new URL(image.src).origin).withContext(file).toBe(location.origin);
      expect(image.naturalWidth / image.naturalHeight)
        .withContext(file)
        .toBeCloseTo(width / height, 2);
    });
  });

  it('draws no image distorted', async () => {
    await site.open('/');

    await loadImages();

    for (const image of images()) {
      const natural = image.naturalWidth / image.naturalHeight;
      const drawn = image.offsetWidth / image.offsetHeight;
      expect(image.offsetWidth).withContext(image.src).toBeGreaterThan(0);
      // A cropped image keeps its proportions whatever the shape of its box.
      if (getComputedStyle(image).objectFit !== 'cover') {
        expect(drawn).withContext(image.src).toBeCloseTo(natural, 2);
      }
    }
  });

  it('keeps its texts and links in place when the images fail', async () => {
    await site.open('/');
    await loadImages();
    // A font that arrives between the two measurements would move the texts.
    await document.fonts.ready;
    const places = () =>
      all('h2, h3, p, a').map((element) => {
        const box = element.getBoundingClientRect();
        const top = box.top - section().getBoundingClientRect().top;
        return [Math.round(top), Math.round(box.left)];
      });
    const loaded = places();

    await Promise.all(
      images().map(
        (image) =>
          new Promise((failed) => {
            image.addEventListener('error', failed, { once: true });
            // Not an image, and not from the network.
            image.src = 'data:image/png;base64,';
          }),
      ),
    );

    expect(places()).toEqual(loaded);
  });

  it('has no fade-in, animation or transition', async () => {
    await site.open('/');

    expect(all('.fade-in, [appFadeIn]')).toEqual([]);
    expect(section().closest('.fade-in, [appFadeIn]')).toBeNull();
    const moving = [section(), ...all('*')].flatMap((element) =>
      [undefined, '::before', '::after']
        .map((pseudo) => getComputedStyle(element, pseudo))
        .filter(
          (style) =>
            style.animationName !== 'none' ||
            style.transitionDuration !== '0s' ||
            style.opacity === '0',
        )
        .map(() => element.getAttribute('class') ?? element.tagName),
    );
    expect(moving).toEqual([]);
  });
});
