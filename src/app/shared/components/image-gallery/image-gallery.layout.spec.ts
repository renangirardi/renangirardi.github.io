// The `about-gallery` Brief, "Look" (criterion 4) and its edge cases. The
// values are written here as the Brief's table has them.
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageGalleryComponent } from './image-gallery.component';
import { ImageGalleryService } from '../../../core/services/image-gallery.service';
import { colors } from '../../../../styles/tokens';
import { fakeImages } from '../../../../testing/fake-images';
import {
  box,
  moving,
  overflowOf,
  rgb,
  styleOf,
} from '../../../../testing/layout';
import { inNarrowFrame } from '../../../../testing/narrow-frame';

describe('about-gallery look', () => {
  let fixture: ComponentFixture<ImageGalleryComponent>;
  let page: HTMLElement;

  // Invented images, which do not exist: the places hold without them.
  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: ImageGalleryService,
          useValue: { getAboutMeImages: async () => fakeImages(12) },
        },
      ],
    });
    fixture = TestBed.createComponent(ImageGalleryComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    page = fixture.nativeElement;
  });

  const one = <T extends HTMLElement = HTMLElement>(selector: string) =>
    page.querySelector<T>(selector)!;
  const all = (selector: string) =>
    Array.from(page.querySelectorAll<HTMLElement>(selector));
  const css = (element: Element, ...names: string[]) =>
    names.map((name) => styleOf(element).getPropertyValue(name));

  // Lays the gallery out in a window of the given size and reads from it.
  function inWindow<T>(width: number, height: number, read: () => T): T {
    const frame = inNarrowFrame(page);
    const element = frame.window.frameElement as HTMLElement;
    element.style.width = `${width}px`;
    element.style.height = `${height}px`;
    element.style.border = '0';
    // No scrollbar takes width from the window, as on a phone.
    frame.window.document.documentElement.style.overflowY = 'hidden';
    try {
      return read();
    } finally {
      frame.remove();
    }
  }

  function openFirst(): HTMLDialogElement {
    const dialog = one<HTMLDialogElement>('dialog');
    one('li button').click();
    fixture.detectChanges();
    return dialog;
  }

  // Window width, columns and gap, on both sides of each change.
  const grids = [
    [1280, 4, '20px'],
    [901, 4, '20px'],
    [900, 3, '16px'],
    [768, 3, '16px'],
    [601, 3, '16px'],
    [600, 2, '12px'],
    [375, 2, '12px'],
    [320, 2, '12px'],
  ] as const;
  for (const [width, columns, gap] of grids) {
    it(`criterion 4: has ${columns} equal columns of square images, ${gap} apart, at ${width} px`, () => {
      const measured = inWindow(width, 2000, () => {
        const tiles = all('li button').map(box);
        return {
          columns: tiles.filter(({ top }) => top === tiles[0].top).length,
          sizes: new Set(
            tiles.flatMap((t) => [t.width.toFixed(1), t.height.toFixed(1)]),
          ).size,
          width: tiles[0].width,
          column: box(one('li')).width,
          gap: css(one('ul'), 'row-gap', 'column-gap'),
          overflow: overflowOf(page),
        };
      });

      expect(measured.columns).toBe(columns);
      expect(measured.sizes).toBe(1);
      expect(measured.width).toBeCloseTo(measured.column, 1);
      expect(measured.gap).toEqual([gap, gap]);
      expect(measured.overflow).toBe(0);
    });
  }

  it("criterion 4: draws each image muted, filling its button's border", () => {
    const button = one('li button');
    const image = one('li img');

    expect(
      css(
        button,
        'border-top-left-radius',
        'border-top-width',
        'border-top-style',
        'border-top-color',
        'background-color',
      ),
    ).toEqual([
      '14px',
      '1px',
      'solid',
      rgb(colors.borderStrong),
      rgb(colors.surface),
    ]);
    expect(css(image, 'object-fit', 'filter')).toEqual([
      'cover',
      'saturate(0.7) brightness(0.8)',
    ]);
    expect([image.offsetWidth, image.offsetHeight]).toEqual([
      button.clientWidth,
      button.clientHeight,
    ]);
  });

  it('criterion 4: shows the image with keyboard focus in full color, with a primary border', () => {
    const button = one('li button');

    button.focus({ focusVisible: true } as FocusOptions);

    expect(css(one('li img'), 'filter')).toEqual(['none']);
    expect(css(button, 'border-top-color')).toEqual([rgb(colors.primary)]);
  });

  it('criterion 4: covers the window with a dialog with no border, that scrolls', () => {
    const dialog = openFirst();
    // A tall figure has no room to be centered, and starts where the space does.
    one('figure').style.minHeight = '300vh';

    expect(box(one('figure')).top - box(dialog).top).toBeCloseTo(72, 1);
    expect(
      css(
        dialog,
        'border-top-width',
        'background-color',
        'padding-right',
        'padding-bottom',
        'padding-left',
        'overflow-y',
      ),
    ).toEqual(['0px', 'rgba(2, 8, 9, 0.95)', '20px', '24px', '20px', 'auto']);
  });

  // Karma cannot send real keys. These two check what makes the scroll keys
  // work; /mnt/project-files/about-gallery/conferir.cjs presses them.
  // The keys scroll what holds the focused element, which a fixed one leaves.
  it('keeps its only focusable element, the close button, not fixed and inside the dialog that scrolls', () => {
    const dialog = openFirst();
    one('figure').style.minHeight = '300vh';
    const focusable = all('dialog :is(button, a[href], input, [tabindex])');

    expect(focusable).toEqual([one('dialog button')]);
    expect(css(focusable[0], 'position')).not.toEqual(['fixed']);
    expect(css(dialog, 'overflow-y')).toEqual(['auto']);
    expect(dialog.scrollHeight).toBeGreaterThan(dialog.clientHeight);
  });

  it('does not pass the scroll of the dialog on to the page behind', () => {
    expect(css(openFirst(), 'overscroll-behavior-y')).toEqual(['contain']);
  });

  // Window, and the figure's width: the least of the space, 900 and the height
  // less 160, but no less than 200, or than the space if that is less.
  const figures = [
    ['900 at the most', 1280, 1200, 900],
    ['the height less 160', 1280, 800, 640],
    ['the space there is', 375, 667, 335],
    ['the height less 160, in a low window', 667, 375, 215],
    ['no less than 200', 667, 300, 200],
    ['the space, when it is under 200', 200, 600, 160],
  ] as const;
  for (const [rule, width, height, expected] of figures) {
    it(`criterion 4: makes the figure ${rule}: ${expected} px at ${width}x${height}, centered`, () => {
      const dialog = openFirst();

      const measured = inWindow(width, height, () => {
        dialog.close();
        dialog.showModal();
        const figure = box(one('figure'));
        const image = box(one('figure img'));
        return {
          figure: figure.width,
          sides: [figure.left, dialog.clientWidth - figure.right],
          image: [image.width, image.height],
        };
      });

      expect(measured.figure).toBeCloseTo(expected, 0);
      expect(measured.sides[0]).toBeCloseTo(measured.sides[1], 0);
      expect(measured.image).toEqual([measured.figure, measured.figure]);
    });
  }

  // The invented image fails to load, so this is also the edge case of an image
  // that is slow or fails: it keeps its space and the caption stays in place.
  it('criterion 4: draws the enlarged image with no filter and the caption 16 px below', () => {
    openFirst();
    const image = one('figure img');
    const caption = one('figcaption');

    expect(css(image, 'border-top-left-radius', 'filter')).toEqual([
      '14px',
      'none',
    ]);
    expect(box(image).height).toBeCloseTo(box(one('figure')).width, 0);
    expect(box(caption).top - box(image).bottom).toBeCloseTo(16, 1);
    expect(
      css(caption, 'font-size', 'line-height', 'text-align', 'color'),
    ).toEqual(['18px', '27px', 'center', rgb(colors.text)]);
  });

  // Window width, and the button's distance from the right: max(16px, 2vw).
  for (const [width, right] of [
    [1280, 25.6],
    [375, 16],
  ]) {
    it(`criterion 4: keeps the round close button 16 px from the top and ${right} px from the right at ${width}`, () => {
      const dialog = openFirst();

      const measured = inWindow(width, 800, () => {
        dialog.close();
        dialog.showModal();
        const button = one('dialog button');
        const measure = () => {
          const place = box(button);
          // From the dialog's inner edge: a classic scrollbar is outside it.
          const right = dialog.clientWidth - place.right;
          return [place.top, right, place.width, place.height];
        };
        const before = measure();
        one('figure').style.minHeight = '300vh';
        dialog.scrollTop = dialog.scrollHeight;
        const after = measure();
        const scrolled = dialog.scrollTop;
        one('figure').style.minHeight = '';
        return {
          places: [before, after],
          scrolled,
          style: css(
            button,
            'border-top-width',
            'font-size',
            'border-top-left-radius',
          ),
          glyph: button.textContent!.trim(),
        };
      });

      expect(measured.scrolled).toBeGreaterThan(800);
      for (const place of measured.places) {
        expect(place[0]).toBeCloseTo(16, 1);
        expect(place[1]).toBeCloseTo(right, 1);
        expect(place.slice(2)).toEqual([48, 48]);
      }
      expect(measured.style).toEqual(['2px', '28px', '9999px']);
      expect(measured.glyph).toBe('×');
    });
  }

  it('criterion 4: has no transition or animation, with the dialog closed or open', () => {
    expect(moving(page)).withContext('closed').toEqual([]);

    const dialog = openFirst();

    expect(moving(page)).withContext('open').toEqual([]);
    const backdrop = getComputedStyle(dialog, '::backdrop');
    expect([backdrop.animationName, backdrop.transitionDuration]).toEqual([
      'none',
      '0s',
    ]);
  });

  it('keeps the size of a button, and the description, when its image fails', async () => {
    const button = one('li button');
    const image = one<HTMLImageElement>('li img');
    const size = () => [box(button).width, box(button).height];
    const after = (event: string, source: string) =>
      new Promise((resolve) => {
        image.addEventListener(event, resolve, { once: true });
        image.src = source;
      });
    image.loading = 'eager';
    await after(
      'load',
      'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="9" height="9"/>',
    );
    const loaded = size();

    await after('error', 'data:image/png,not-an-image');

    expect(size()).toEqual(loaded);
    expect(image.alt).toBe('Fake image 1');
  });

  it('scrolls a low window to the whole caption, with the close button still in place over it', () => {
    const dialog = openFirst();

    const measured = inWindow(667, 300, () => {
      dialog.close();
      dialog.showModal();
      const button = one('dialog button');
      const hidden = box(one('figcaption')).bottom > 300;
      dialog.scrollTop = dialog.scrollHeight;
      const caption = box(one('figcaption'));
      const place = box(button);
      const onTop = dialog.ownerDocument.elementFromPoint(
        place.x + place.width / 2,
        place.y + place.height / 2,
      );
      return {
        hidden,
        scrolled: dialog.scrollTop > 0,
        caption: caption.top >= 0 && caption.bottom <= 300,
        top: place.top,
        onTop: onTop === button,
      };
    });

    expect(measured).toEqual({
      hidden: true,
      scrolled: true,
      caption: true,
      top: 16,
      onTop: true,
    });
  });
});
