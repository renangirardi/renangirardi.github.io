import {
  ChangeDetectionStrategy,
  Component,
  Input,
  inject,
} from '@angular/core';

import { RESUME_PDF_TEXTS } from '../../../core/content/resume-pdf-texts';
import { LanguageService } from '../../../core/services/language.service';
import type { TranslatedText } from '../../../core/utils/translated-text/translated-text';

/** Downloads the résumé PDF of the page's language. A link: it is a file. */
@Component({
  selector: 'app-resume-download',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './resume-download.component.html',
  styleUrl: './resume-download.component.css',
})
export class ResumeDownloadComponent {
  @Input({ required: true }) text!: TranslatedText;
  protected readonly language = inject(LanguageService);
  protected readonly texts = RESUME_PDF_TEXTS;
}
