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
      imports: [ImageGalleryComponent]
    })
    .compileComponents();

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
    Array.from(page.querySelectorAll<HTMLImageElement>('.imageItem img'));
  const sources = () => thumbnails().map((img) => img.getAttribute('src'));
  const modal = () => page.querySelector<HTMLElement>('.modal')!;
  const names = (from: number, to: number) =>
    fakeImages(12)
      .slice(from - 1, to)
      .map((image) => image.src);

  function render(gallery: string) {
    fixture = TestBed.createComponent(ImageGalleryComponent);
    fixture.componentRef.setInput('galleryImages', gallery);
    fixture.autoDetectChanges();
    page = fixture.nativeElement;
  }

  async function imagesArrive() {
    images.resolve(fakeImages(12));
    await fixture.whenStable();
  }

  async function press(key: string) {
    document.dispatchEvent(new KeyboardEvent('keydown', { key }));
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
    render('about-me-1');
    expect(thumbnails().length).toBe(0);

    await imagesArrive();

    expect(thumbnails()[0].getAttribute('src')).toBe('fake-image-1.png');
    expect(thumbnails()[0].alt).toBe('Fake image 1');
  });

  it('shows images 1 to 6 of 12 for about-me-1', async () => {
    render('about-me-1');

    await imagesArrive();

    expect(sources()).toEqual(names(1, 6));
  });

  it('shows images 7 to 12 of 12 for about-me-2', async () => {
    render('about-me-2');

    await imagesArrive();

    expect(sources()).toEqual(names(7, 12));
  });

  it('shows no image and requests none for an unknown gallery name', async () => {
    render('unknown');

    await fixture.whenStable();

    expect(getImages).not.toHaveBeenCalled();
    expect(thumbnails().length).toBe(0);
  });

  it('shows a clicked image enlarged', async () => {
    render('about-me-1');
    await imagesArrive();
    expect(getComputedStyle(modal()).display).toBe('none');

    thumbnails()[2].click();

    expect(getComputedStyle(modal()).display).toBe('block');
    expect(page.querySelector<HTMLImageElement>('.modal-content')!.src).toBe(
      thumbnails()[2].src,
    );
  });

  it('hides the enlarged image when Escape is pressed', async () => {
    render('about-me-1');
    await imagesArrive();
    thumbnails()[0].click();

    await press('Escape');

    expect(getComputedStyle(modal()).display).toBe('none');
  });

  it('keeps the enlarged image when another key is pressed', async () => {
    render('about-me-1');
    await imagesArrive();
    thumbnails()[0].click();

    await press('Enter');

    expect(getComputedStyle(modal()).display).toBe('block');
  });
});
