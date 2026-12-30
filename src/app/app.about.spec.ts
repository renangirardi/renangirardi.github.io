// Criteria 1 to 4 of the `about-page` Brief. The texts and addresses are
// written here as the Brief has them, never read from the application. The tab
// titles are in `app.texts.spec.ts`, and what enlarging an image does in the
// image gallery's spec.
import { mountApp } from '../testing/mount-app';
import { moving } from '../testing/layout';
import { restoreDocument } from '../testing/restore-document';

const PAGE = 'app-about-me';
const INSTAGRAM = 'https://www.instagram.com/ai.cthulhu';
// The close button of each gallery's enlarged image.
const CLOSE = '×';

const ENGLISH = {
  address: '/about',
  lang: 'en',
  alt: 'Portrait of Renan Girardi',
  headings: ['About me', 'Outside of work', 'Cthulhu, just for fun'],
  introduction: [
    'I was born in Porto Alegre, in the south of Brazil. I liked strategy and city-building games so much that I went to study business. Once I worked in the field, I saw that what fascinated me was the computer itself, and what could be built with it.',
    'In 2020, a game changed my course: Hellblade: Senua’s Sacrifice. It guides the player with almost no interface on the screen, and its behind-the-scenes video made me want to create digital experiences too. That year I moved my career to technology for good.',
  ],
  interests: [
    'Taekwondo',
    'My sport today, after boxing, running, soccer, swimming and volleyball.',
    'Books and movies',
    'The Witcher books and The Lord of the Rings movies.',
    'Music',
    'Pink Floyd, Pearl Jam and Angra.',
    'Games',
    'Strategy and city building, and Eldritch Horror on the table.',
  ],
  cthulhu:
    'I have used generative AI since 2022, and not only for work. With friends, I make images of Cthulhu, the monster from H. P. Lovecraft’s stories, in unlikely situations: at the supermarket, in famous movies or playing poker. They are on Instagram, at',
};

const PORTUGUESE: typeof ENGLISH = {
  address: '/pt/about',
  lang: 'pt-BR',
  alt: 'Retrato de Renan Girardi',
  headings: ['Sobre mim', 'Fora do trabalho', 'Cthulhu, só por diversão'],
  introduction: [
    'Nasci em Porto Alegre, no sul do Brasil. Gostava tanto de jogos de estratégia e de construir cidades que fui estudar administração. Já trabalhando na área, percebi que o que me fascinava era o próprio computador e o que dava para criar com ele.',
    'Em 2020, um jogo mudou meu rumo: Hellblade: Senua’s Sacrifice. Ele guia o jogador quase sem interface na tela, e o vídeo de bastidores me deu vontade de criar experiências digitais também. Naquele ano, levei minha carreira de vez para a tecnologia.',
  ],
  interests: [
    'Taekwondo',
    'Meu esporte hoje, depois de boxe, corrida, futebol, natação e vôlei.',
    'Livros e filmes',
    'Os livros de The Witcher e os filmes de O Senhor dos Anéis.',
    'Música',
    'Pink Floyd, Pearl Jam e Angra.',
    'Jogos',
    'Estratégia e construção de cidades, e Eldritch Horror na mesa.',
  ],
  cthulhu:
    'Uso IA generativa desde 2022, e não só no trabalho. Com amigos, crio imagens do Cthulhu, o monstro das histórias de H. P. Lovecraft, em situações improváveis: no supermercado, em filmes famosos ou jogando pôquer. Elas estão no Instagram, em',
};

describe('about-page on the site', () => {
  restoreDocument();
  const site = mountApp();

  const one = <T extends Element = HTMLElement>(selector: string) =>
    site.app.querySelector<T>(selector)!;
  const all = (selector: string) =>
    Array.from(site.app.querySelectorAll<HTMLElement>(selector));
  const langAround = (element: Element) =>
    element.closest('[lang]')!.getAttribute('lang');

  function expectContent(expected: typeof ENGLISH): void {
    const [h1, interests, cthulhu] = expected.headings;
    expect(site.textsOf(PAGE)).toEqual([
      h1,
      ...expected.introduction,
      interests,
      ...expected.interests,
      cthulhu,
      expected.cthulhu,
      '@ai.cthulhu',
      '.',
      CLOSE,
      CLOSE,
    ]);
    // The space before the link, and none before the full stop.
    expect(
      one(`${PAGE} a`).parentElement!.textContent!.replace(/\s+/g, ' ').trim(),
    ).toBe(`${expected.cthulhu} @ai.cthulhu.`);
    expect(one(`${PAGE} img`).getAttribute('alt')).toBe(expected.alt);
    expect(all('h1').map((h) => h.textContent!.trim())).toEqual([h1]);
    expect(all(`${PAGE} h2`).length).toBe(2);
    expect(all(`${PAGE} dl`).length).toBe(1);
    expect(all(`${PAGE} dt`).length).toBe(4);
    expect(all(`${PAGE} dd`).length).toBe(4);
    expect(
      all('app-inner-banner, app-next-page, app-button, app-about-me button'),
    ).toEqual([]);
  }

  for (const expected of [ENGLISH, PORTUGUESE]) {
    const { address, lang } = expected;

    it(`criterion 1: shows the sections and texts, in order, when ${address} is opened directly`, async () => {
      await site.open(address);

      expectContent(expected);
    });

    it(`criterion 2: marks every new text and the portrait ${lang}, and the galleries en, at ${address}`, async () => {
      await site.open(address);

      const added = all(
        `${PAGE} :is(h1, h2, p, dt, dd, p a, img.portrait__image)`,
      );
      expect(added.length).toBe(16);
      expect(added.map(langAround)).toEqual(added.map(() => lang));
      const images = all('app-image-gallery img');
      expect(images.length).toBeGreaterThan(12);
      expect(images.map(langAround)).toEqual(images.map(() => 'en'));
    });
  }

  for (const [from, to] of [
    [ENGLISH, PORTUGUESE],
    [PORTUGUESE, ENGLISH],
  ]) {
    it(`criterion 1: changes the texts from ${from.address} to ${to.address} without a reload`, async () => {
      await site.open(from.address);
      const header = one('header');

      await site.open(to.address);

      expectContent(to);
      expect(one('header')).toBe(header);
    });
  }

  it('criterion 3: has one link, to Instagram, in a new tab with no opener', async () => {
    await site.open('/about');

    expect(
      all(`${PAGE} a`).map((link) => [
        link.getAttribute('href'),
        link.getAttribute('target'),
        link.getAttribute('rel'),
      ]),
    ).toEqual([[INSTAGRAM, '_blank', 'noopener']]);
  });

  it("criterion 3: loads the portrait from the site's own address, undistorted and not lazily", async () => {
    await site.open('/about');
    const image = one<HTMLImageElement>(`${PAGE} img`);

    // Rejects if the file is not served or is not an image.
    await image.decode();

    expect(image.getAttribute('src')).toBe(
      'assets/images/homepage/portrait.webp',
    );
    expect(image.getAttribute('width')).toBe('400');
    expect(image.getAttribute('height')).toBe('496');
    expect(image.getAttribute('loading')).toBeNull();
    expect([image.naturalWidth, image.naturalHeight]).toEqual([400, 496]);
    expect([image.offsetWidth, image.offsetHeight]).toEqual([200, 248]);
  });

  it('criterion 3: has no animation or transition outside the galleries', async () => {
    await site.open('/pt/about');

    all('app-image-gallery').forEach((gallery) => gallery.remove());

    expect(moving(one(PAGE))).toEqual([]);
  });

  it('criterion 4: holds the 12 images in two galleries, in order, after the Cthulhu paragraph', async () => {
    await site.open('/about');

    const paragraph = one(`${PAGE} a`).parentElement!;
    const galleries = all('app-image-gallery');
    expect(galleries.length).toBe(2);
    for (const gallery of galleries) {
      expect(paragraph.compareDocumentPosition(gallery)).toBe(
        Node.DOCUMENT_POSITION_FOLLOWING,
      );
    }
    const numbers = galleries.map((gallery) =>
      Array.from(gallery.querySelectorAll('.imageItem img'), (image) =>
        image.getAttribute('src'),
      ),
    );
    const source = (n: number) =>
      `assets/images/about-me/ai.cthulhu__${String(n).padStart(2, '0')}.jpg`;
    expect(numbers).toEqual([
      [1, 2, 3, 4, 5, 6].map(source),
      [7, 8, 9, 10, 11, 12].map(source),
    ]);
  });

  // Nothing around the galleries may confine the enlarged image.
  it('criterion 4: enlarges an image over the whole window, above the page and the header', async () => {
    await site.open('/about');

    all('app-image-gallery .imageItem img')[11].click();
    await site.settle();

    const modal = all('app-image-gallery .modal')[1];
    const { x, y, width, height } = modal.getBoundingClientRect();
    const root = document.documentElement;
    expect([x, y, width, height]).toEqual([
      0,
      0,
      root.clientWidth,
      root.clientHeight,
    ]);
    one('header').scrollIntoView();
    const link = one('header a').getBoundingClientRect();
    expect(document.elementFromPoint(link.x + 1, link.y + 1)).toBe(modal);
  });
});
