import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { RESUME_EDUCATION_TEXTS } from '../../../../core/content/resume-education-texts';
import { LanguageService } from '../../../../core/services/language.service';
import type { TranslatedText } from '../../../../core/utils/translated-text/translated-text';

@Component({
  selector: 'app-cv-education',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './cv-education.component.html',
  styleUrl: './cv-education.component.css',
})
export class CvEducationComponent {
  protected readonly language = inject(LanguageService);
  protected readonly texts = RESUME_EDUCATION_TEXTS;

  protected label(tag: TranslatedText | string): string {
    return typeof tag === 'string' ? tag : this.language.text(tag);
  }
}
