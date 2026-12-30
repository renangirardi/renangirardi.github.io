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
