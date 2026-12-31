// Criteria 1 to 3 of the `about-gallery` Brief on the whole site. The texts are
// written here as the Brief has them, never read from the application.
import { TestBed } from '@angular/core/testing';
import { NavigationEnd, Router } from '@angular/router';
import { filter, firstValueFrom } from 'rxjs';

import { mountApp } from '../testing/mount-app';
import { restoreDocument } from '../testing/restore-document';

const ENGLISH = {
  address: '/about',
  lang: 'en',
  close: 'Close',
  texts: [
    'Cthulhu doing his grocery shopping',
    'Cthulhu as Girl with a Pearl Earring',
    'Cthulhu as the Predator',
    'My Neighbor Cthulhu, at the bus stop in the rain',
    'Rocky Balboa vs. Cthulhu',
    'Cthulhu as a plastic toy',
    'Cthulhu vs. Mega Man',
    'Cthulhu as Ryu from Street Fighter',
    'Cthulhu in Planet of the Apes',
    'Cthulhu playing poker',
    'Cthulhu as a Lego set',
    'Cthulhu as Shinji from Neon Genesis Evangelion',
  ],
};

const PORTUGUESE: typeof ENGLISH = {
  address: '/pt/about',
  lang: 'pt-BR',
  close: 'Fechar',
  texts: [
    'Cthulhu fazendo compras no supermercado',
    'Cthulhu como a Moça com Brinco de Pérola',
    'Cthulhu como o Predador',
    'Meu Amigo Cthulhu, no ponto de ônibus na chuva',
    'Rocky Balboa contra Cthulhu',
    'Cthulhu como boneco de plástico',
    'Cthulhu contra Mega Man',
    'Cthulhu como Ryu, de Street Fighter',
    'Cthulhu em Planeta dos Macacos',
    'Cthulhu jogando pôquer',
    'Cthulhu como caixa de Lego',
    'Cthulhu como Shinji, de Neon Genesis Evangelion',
  ],
};

describe('about-gallery on the site', () => {
  restoreDocument();
  const site = mountApp();

  const one = <T extends Element = HTMLElement>(selector: string) =>
    site.app.querySelector<T>(`app-image-gallery ${selector}`)!;
  const all = (selector: string) =>
    Array.from(
      site.app.querySelectorAll<HTMLElement>(`app-image-gallery ${selector}`),
    );
  const langAround = (element: Element) =>
    element.closest('[lang]')!.getAttribute('lang');

  function expectGallery(expected: typeof ENGLISH): void {
    expect(all('ul > li').length).toBe(12);
    expect(
      all('ul > li').map((item) => {
        const button = item.firstElementChild!;
        const image = button.firstElementChild!;
        return [
          item.children.length,
          button.tagName,
          button.getAttribute('type'),
          button.getAttribute('aria-haspopup'),
          image.tagName,
          ...['src', 'alt', 'width', 'height', 'loading'].map((name) =>
            image.getAttribute(name),
          ),
        ];
      }),
    ).toEqual(
      expected.texts.map((text, i) => [
        1,
        'BUTTON',
        'button',
        'dialog',
        'IMG',
        `assets/images/about-me/ai.cthulhu__${String(i + 1).padStart(2, '0')}.jpg`,
        text,
        '1024',
        '1024',
        'lazy',
      ]),
    );
    expect(one('dialog > button').getAttribute('aria-label')).toBe(
      expected.close,
    );
    const marked = all('img, figcaption, dialog > button');
    expect(marked.length).toBe(15);
    expect(marked.map(langAround)).toEqual(marked.map(() => expected.lang));
  }

  async function openImage(index: number): Promise<HTMLDialogElement> {
    all('li button')[index].click();
    await site.settle();
    return one<HTMLDialogElement>('dialog');
  }

  for (const expected of [ENGLISH, PORTUGUESE]) {
    const { address } = expected;

    it(`criterion 1: shows the 12 images with their markup and texts when ${address} is opened directly`, async () => {
      await site.open(address);

      expectGallery(expected);
    });

    it(`criterion 2: captions and names each of the 12 enlarged images at ${address}`, async () => {
      await site.open(address);
      const read: unknown[] = [];

      for (let i = 0; i < 12; i++) {
        const dialog = await openImage(i);
        read.push([
          one('figcaption').textContent!.trim(),
          dialog.getAttribute('aria-label'),
        ]);
        one('dialog > button').click();
      }

      expect(read).toEqual(expected.texts.map((text) => [text, text]));
    });
  }

  for (const [from, to] of [
    [ENGLISH, PORTUGUESE],
    [PORTUGUESE, ENGLISH],
  ]) {
    it(`criterion 1: changes the gallery from ${from.address} to ${to.address} without a reload`, async () => {
      await site.open(from.address);
      await openImage(3);
      one('dialog > button').click();
      const header = site.app.querySelector('header');

      await site.open(to.address);

      expectGallery(to);
      await openImage(3);
      expect(one('figcaption').textContent!.trim()).toBe(to.texts[3]);
      expect(site.app.querySelector('header')).toBe(header);
    });
  }

  // The Back button, with the dialog open.
  for (const [previous, description] of [
    ['/pt/about', 'the same page in the other language'],
    ['/', 'another page'],
  ]) {
    it(`leaves no dialog open when Back goes to ${description}`, async () => {
      await site.open(previous);
      await site.open('/about');
      const dialog = await openImage(0);
      expect(dialog.matches(':modal')).toBeTrue();
      const router = TestBed.inject(Router);
      router.setUpLocationChangeListener();
      const arrived = firstValueFrom(
        router.events.pipe(filter((e) => e instanceof NavigationEnd)),
      );

      site.location.back();
      await arrived;
      await site.settle();

      expect(site.location.path() || '/').toBe(previous);
      expect(document.querySelectorAll('dialog[open]').length).toBe(0);
      expect(dialog.isConnected).toBeFalse();
    });
  }
});
