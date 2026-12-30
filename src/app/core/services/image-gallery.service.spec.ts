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
      expect(typeof img.alt.en).toBe('string');
      expect(typeof img.alt['pt-BR']).toBe('string');
    });
  });

  it('should not mutate the images when modifying the returned array', async () => {
    const images = await service.getAboutMeImages();

    images.push({ src: 'extra.png', alt: { en: 'Extra', 'pt-BR': 'Extra' } });

    expect((await service.getAboutMeImages()).length).toBe(12);
  });

  it('has 12 images, each with an alt text that is not blank', async () => {
    const images = await service.getAboutMeImages();

    expect(images.length).toBe(12);
    expect(
      images.filter(({ alt }) => !alt.en.trim() || !alt['pt-BR'].trim()),
    ).toEqual([]);
  });

  it('gives the next call unchanged images after the returned ones are changed', async () => {
    const images = await service.getAboutMeImages();
    const original = structuredClone(images);

    images[0].alt = { en: 'Changed', 'pt-BR': 'Mudado' };
    images.pop();

    expect(await service.getAboutMeImages()).toEqual(original);
  });
});
