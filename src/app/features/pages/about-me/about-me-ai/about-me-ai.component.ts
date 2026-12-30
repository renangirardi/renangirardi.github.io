import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { ABOUT_TEXTS } from '../../../../core/content/about-texts';
import { LanguageService } from '../../../../core/services/language.service';
import { ImageGalleryComponent } from '../../../../shared/components/image-gallery/image-gallery.component';

@Component({
  selector: 'app-about-me-ai',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ImageGalleryComponent],
  templateUrl: './about-me-ai.component.html',
  styleUrls: ['../about-section.css', './about-me-ai.component.css'],
})
export class AboutMeAiComponent {
  protected readonly language = inject(LanguageService);
  protected readonly texts = ABOUT_TEXTS.cthulhu;
}
