import { Injectable } from '@angular/core';

import { GALLERY_IMAGES } from '../content/gallery-images';
import { ImageGalleryItem } from '../models/image-gallery-item';

@Injectable({
  providedIn: 'root',
})
export class ImageGalleryService {
  async getAboutMeImages(): Promise<ImageGalleryItem[]> {
    return structuredClone(GALLERY_IMAGES);
  }
}
