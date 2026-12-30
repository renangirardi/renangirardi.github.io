import { TestBed } from '@angular/core/testing';

import { ImageGalleryService } from './image-gallery.service';

describe('ImageGalleryService', () => {
  let service: ImageGalleryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ImageGalleryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return an array of images from getAboutMeImages', async () => {
    const images = await service.getAboutMeImages();

    expect(Array.isArray(images)).toBeTrue();
  });

  it('should return images with src and alt properties in getAboutMeImages', async () => {
    const images = await service.getAboutMeImages();

    expect(images.length).toBe(12);
    images.forEach((img) => {
      expect(typeof img.src).toBe('string');
      expect(typeof img.alt).toBe('string');
    });
  });

  it('should not mutate the images when modifying the returned array', async () => {
    const images = await service.getAboutMeImages();

    images.push({ src: 'extra.png', alt: 'Extra' });

    expect((await service.getAboutMeImages()).length).toBe(12);
  });
});
