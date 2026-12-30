import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { RESUME_PDF_TEXTS } from '../../../../core/content/resume-pdf-texts';
import { RESUME_SUMMARY_TEXTS } from '../../../../core/content/resume-summary-texts';
import { LanguageService } from '../../../../core/services/language.service';
import { ResumeDownloadComponent } from '../../../../shared/components/resume-download/resume-download.component';

@Component({
  selector: 'app-cv-summary',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ResumeDownloadComponent],
  templateUrl: './cv-summary.component.html',
  styleUrl: './cv-summary.component.css',
})
export class CvSummaryComponent {
  protected readonly language = inject(LanguageService);
  protected readonly texts = RESUME_SUMMARY_TEXTS;
  protected readonly downloadText = RESUME_PDF_TEXTS.pageButton;
}
