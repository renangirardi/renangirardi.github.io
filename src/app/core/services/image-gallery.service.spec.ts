import { TestBed } from '@angular/core/testing';

import { ImageGalleryService } from './image-gallery.service';
import { fakeFetch } from '../../../testing/fake-fetch';
import { fakeImages } from '../../../testing/fake-images';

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
    fakeFetch(fakeImages(12));

    const images = await service.getAboutMeImages();

    expect(Array.isArray(images)).toBeTrue();
  });

  it('should return images with src and alt properties in getAboutMeImages', async () => {
    fakeFetch(fakeImages(12));

    const images = await service.getAboutMeImages();

    expect(images.length).toBe(12);
    images.forEach((img) => {
      expect(typeof img.src).toBe('string');
      expect(typeof img.alt).toBe('string');
    });
  });

  it('should not mutate the images when modifying the returned array', async () => {
    fakeFetch(fakeImages(12));
    const images = await service.getAboutMeImages();

    images.push({ src: 'extra.png', alt: 'Extra' });

    expect((await service.getAboutMeImages()).length).toBe(12);
  });

  it('should reject when the request fails', async () => {
    spyOn(window, 'fetch').and.callFake(() =>
      Promise.reject(new TypeError('Network down')),
    );

    await expectAsync(service.getAboutMeImages()).toBeRejectedWithError(
      'Network down',
    );
  });
});
