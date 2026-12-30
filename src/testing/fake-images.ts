import { ImageGalleryItem } from '../app/core/models/image-gallery-item';

/** Invented gallery entries, numbered from 1. */
export function fakeImages(count: number): ImageGalleryItem[] {
  return Array.from({ length: count }, (_, index) => ({
    src: `fake-image-${index + 1}.png`,
    alt: `Fake image ${index + 1}`,
  }));
}
