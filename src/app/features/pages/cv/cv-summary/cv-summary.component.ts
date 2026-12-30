import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { RESUME_SUMMARY_TEXTS } from '../../../../core/content/resume-summary-texts';
import { LanguageService } from '../../../../core/services/language.service';

@Component({
  selector: 'app-cv-summary',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './cv-summary.component.html',
  styleUrl: './cv-summary.component.css',
})
export class CvSummaryComponent {
  protected readonly language = inject(LanguageService);
  protected readonly texts = RESUME_SUMMARY_TEXTS;
}
