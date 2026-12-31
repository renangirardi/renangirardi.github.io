import { Location } from '@angular/common';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageGalleryComponent } from './image-gallery.component';
import { ImageGalleryItem } from '../../../core/models/image-gallery-item';
import { ImageGalleryService } from '../../../core/services/image-gallery.service';
import { deferred } from '../../../../testing/deferred';
import { fakeImages } from '../../../../testing/fake-images';

describe('ImageGalleryComponent', () => {
  let component: ImageGalleryComponent;
  let fixture: ComponentFixture<ImageGalleryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageGalleryComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ImageGalleryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

describe('ImageGalleryComponent with images', () => {
  let images: ReturnType<typeof deferred<ImageGalleryItem[]>>;
  let getImages: jasmine.Spy;
  let fixture: ComponentFixture<ImageGalleryComponent>;
  let page: HTMLElement;

  const thumbnails = () =>
    Array.from(page.querySelectorAll<HTMLImageElement>('li img'));
  const sources = () => thumbnails().map((img) => img.getAttribute('src'));
  const dialog = () => page.querySelector('dialog')!;
  const buttons = () =>
    Array.from(page.querySelectorAll<HTMLButtonElement>('li button'));
  const enlarged = () => dialog().querySelector('img')!;
  const caption = () => dialog().querySelector('figcaption')!;
  const closeButton = () => dialog().querySelector('button')!;
  // What the dialog shows: the image, its caption and its accessible name.
  const shown = () => [
    enlarged().getAttribute('src'),
    caption().textContent!.trim(),
    dialog().getAttribute('aria-label'),
  ];
  // Resolves after the component's own listener of `close` has run.
  const closing = () =>
    new Promise((resolve) =>
      dialog().addEventListener('close', resolve, { once: true }),
    );

  async function renderWithImages() {
    render();
    await imagesArrive();
  }

  function render() {
    fixture = TestBed.createComponent(ImageGalleryComponent);
    fixture.autoDetectChanges();
    page = fixture.nativeElement;
  }

  async function imagesArrive() {
    images.resolve(fakeImages(12));
    await fixture.whenStable();
  }

  beforeEach(async () => {
    images = deferred<ImageGalleryItem[]>();
    getImages = jasmine
      .createSpy('getAboutMeImages')
      .and.returnValue(images.promise);
    await TestBed.configureTestingModule({
      imports: [ImageGalleryComponent],
      providers: [
        {
          provide: ImageGalleryService,
          useValue: { getAboutMeImages: getImages },
        },
      ],
    }).compileComponents();
  });

  it('shows an image once the data arrives, without a manual change detection', async () => {
    render();
    expect(thumbnails().length).toBe(0);

    await imagesArrive();

    expect(thumbnails()[0].getAttribute('src')).toBe('fake-image-1.png');
    expect(thumbnails()[0].alt).toBe('Fake image 1');
  });

  it('shows all 12 images, in order', async () => {
    render();

    await imagesArrive();

    expect(sources()).toEqual(fakeImages(12).map((image) => image.src));
  });

  it('shows a clicked image enlarged', async () => {
    render();
    await imagesArrive();
    expect(dialog().open).toBeFalse();

    thumbnails()[2].click();

    expect(dialog().matches(':modal')).toBeTrue();
    expect(dialog().querySelector('img')!.src).toBe(thumbnails()[2].src);
  });

  it('criterion 2: has an empty caption, no image and no name before the first opening', async () => {
    await renderWithImages();

    expect(caption().textContent).toBe('');
    expect(enlarged().getAttribute('src')).toBeNull();
    expect(dialog().getAttribute('aria-label')).toBeNull();
  });

  it('criterion 2: opens a modal dialog with the image, its caption and name, and the focus on the close button', async () => {
    await renderWithImages();

    buttons()[2].click();

    expect(dialog().matches(':modal')).toBeTrue();
    expect(shown()).toEqual([
      'fake-image-3.png',
      'Fake image 3',
      'Fake image 3',
    ]);
    expect(
      ['alt', 'width', 'height'].map((name) => enlarged().getAttribute(name)),
    ).toEqual(['', '1024', '1024']);
    expect(document.activeElement).toBe(closeButton());
  });

  // The app coalesces events: what is left to the next change detection is
  // not there yet for who reads the dialog as it opens.
  it('criterion 2: has the image, caption and name written when the dialog opens', async () => {
    await renderWithImages();
    const element = dialog();
    const showModal = element.showModal.bind(element);
    let atOpening: unknown[] = [];
    spyOn(element, 'showModal').and.callFake(() => {
      atOpening = shown();
      showModal();
    });

    buttons()[4].click();

    expect(atOpening).toEqual([
      'fake-image-5.png',
      'Fake image 5',
      'Fake image 5',
    ]);
  });

  it('criterion 2: shows only the new image when another one is opened', async () => {
    await renderWithImages();
    buttons()[2].click();
    closeButton().click();

    buttons()[8].click();

    expect(dialog().querySelectorAll('img').length).toBe(1);
    expect(shown()).toEqual([
      'fake-image-9.png',
      'Fake image 9',
      'Fake image 9',
    ]);
  });

  it('criterion 2: starts each opening at the top of the dialog', async () => {
    await renderWithImages();
    buttons()[0].click();
    dialog().querySelector('figure')!.style.minHeight = '300vh';
    dialog().scrollTop = 200;
    expect(dialog().scrollTop).toBe(200);
    closeButton().click();

    buttons()[1].click();

    expect(dialog().scrollTop).toBe(0);
  });

  // `click()` does not focus the button, as a click in Safari does not: the
  // focus is elsewhere when the dialog opens.
  const ways: [string, () => void][] = [
    ['the close button', () => closeButton().click()],
    [
      'a click outside the figure',
      // The bottom left corner of the window, clear of figure and button.
      () =>
        (
          document.elementFromPoint(
            4,
            document.documentElement.clientHeight - 4,
          ) as HTMLElement
        ).click(),
    ],
    // What the browser does on Escape, which a test cannot send.
    ['the browser', () => dialog().close()],
  ];
  for (const [way, close] of ways) {
    it(`criterion 3: closed by ${way}, gives the focus to the button of the opened image`, async () => {
      await renderWithImages();
      buttons()[1].focus();
      buttons()[7].click();
      const closed = closing();

      close();

      expect(dialog().open).toBeFalse();
      await closed;
      expect(document.activeElement).toBe(buttons()[7]);
    });
  }

  for (const part of ['figure', 'img', 'figcaption']) {
    it(`criterion 3: stays open on a click on the ${part}`, async () => {
      await renderWithImages();
      buttons()[0].click();

      dialog().querySelector<HTMLElement>(part)!.click();

      expect(dialog().matches(':modal')).toBeTrue();
    });
  }

  // A drag, as the browser reports it: the press on one element, and the click
  // on the nearest one that holds both ends, here the dialog.
  const press = (on: Element) =>
    on.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
  const clickOutside = () => {
    press(dialog());
    dialog().click();
  };

  for (const part of ['img', 'figcaption']) {
    it(`stays open when a press on the ${part} is released outside the figure`, async () => {
      await renderWithImages();
      buttons()[0].click();

      press(dialog().querySelector(part)!);
      dialog().click();

      expect(dialog().open).toBeTrue();
    });
  }

  it('closes on a press and release outside the figure', async () => {
    await renderWithImages();
    buttons()[0].click();

    clickOutside();

    expect(dialog().open).toBeFalse();
  });

  it('closes on the next click outside after a drag that kept it open', async () => {
    await renderWithImages();
    buttons()[0].click();
    press(enlarged());
    dialog().click();

    clickOutside();

    expect(dialog().open).toBeFalse();
  });

  it('closes on a click outside after being closed by its button and reopened', async () => {
    await renderWithImages();
    buttons()[0].click();
    press(closeButton());
    closeButton().click();
    buttons()[1].click();

    clickOutside();

    expect(dialog().open).toBeFalse();
  });

  it('criterion 1: changes the texts and `lang` with the language of the address, without a reload', async () => {
    await renderWithImages();
    const read = () => [
      page.getAttribute('lang'),
      thumbnails()[0].alt,
      closeButton().getAttribute('aria-label'),
    ];
    buttons()[0].click();
    expect(read()).toEqual(['en', 'Fake image 1', 'Close']);

    TestBed.inject(Location).go('/pt/about');
    fixture.changeDetectorRef.markForCheck();
    await fixture.whenStable();

    expect(read()).toEqual(['pt-BR', 'Imagem falsa 1', 'Fechar']);
    expect(shown().slice(1)).toEqual(['Imagem falsa 1', 'Imagem falsa 1']);
  });
});

describe('ImageGalleryComponent close button', () => {
  it('has a dark background and a visible edge of its own, 48 px wide', async () => {
    await TestBed.configureTestingModule({
      imports: [ImageGalleryComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(ImageGalleryComponent);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    page.querySelector('dialog')!.showModal();

    const close = getComputedStyle(page.querySelector('dialog button')!);

    expect(close.backgroundColor).toBe('rgba(3, 13, 16, 0.8)');
    expect(close.borderTopColor).toBe('rgb(79, 138, 134)');
    expect(close.color).toBe('rgb(255, 255, 255)');
    expect(close.width).toBe('48px');
    expect(close.height).toBe('48px');
  });
});
