import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  OnInit,
} from '@angular/core';

import { INTERFACE_TEXTS } from '../../../core/content/interface-texts';
import { ImageGalleryItem } from '../../../core/models/image-gallery-item';
import { ImageGalleryService } from '../../../core/services/image-gallery.service';
import { LanguageService } from '../../../core/services/language.service';

/** The images in a grid, each enlarged in one modal dialog. */
@Component({
  selector: 'app-image-gallery',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './image-gallery.component.html',
  styleUrls: [
    './image-gallery.component.css',
    './image-gallery-dialog.component.css',
  ],
  host: { '[attr.lang]': 'language.current' },
})
export class ImageGalleryComponent implements OnInit {
  protected readonly language = inject(LanguageService);
  protected readonly texts = INTERFACE_TEXTS;
  private readonly service = inject(ImageGalleryService);
  private readonly changes = inject(ChangeDetectorRef);

  protected images: ImageGalleryItem[] = [];
  protected opened?: ImageGalleryItem;
  private opener?: HTMLElement;
  private pressStartedInside = false;

  protected get caption(): string {
    return this.opened ? this.language.text(this.opened.alt) : '';
  }

  async ngOnInit(): Promise<void> {
    this.images = await this.service.getAboutMeImages();
  }

  protected open(
    image: ImageGalleryItem,
    opener: HTMLElement,
    dialog: HTMLDialogElement,
  ): void {
    this.opened = image;
    this.opener = opener;
    // Before opening: the app coalesces events, and would write the image and
    // the name of the dialog only in the next frame.
    this.changes.detectChanges();
    dialog.showModal();
    // The browser keeps the scroll of the last time.
    dialog.scrollTop = 0;
  }

  protected notePress(event: PointerEvent): void {
    this.pressStartedInside = event.target !== event.currentTarget;
  }

  // The figure and the button are children: only a click around them has the
  // dialog itself as its target. So has a press on one of them released
  // outside, which is not a click outside.
  protected closeOnOutsideClick(event: MouseEvent): void {
    const dialog = event.currentTarget as HTMLDialogElement;
    if (event.target === dialog && !this.pressStartedInside) dialog.close();
  }

  // Safari does not focus a button on click, so the browser alone would not
  // give the focus back to it.
  protected returnFocus(): void {
    this.opener?.focus();
  }
}
