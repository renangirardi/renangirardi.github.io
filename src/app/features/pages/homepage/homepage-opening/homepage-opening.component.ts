import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { OPENING_TEXTS } from '../../../../core/content/opening-texts';
import { RESUME_PDF_TEXTS } from '../../../../core/content/resume-pdf-texts';
import { LanguageService } from '../../../../core/services/language.service';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { ResumeDownloadComponent } from '../../../../shared/components/resume-download/resume-download.component';

@Component({
  selector: 'app-homepage-opening',
  changeDetection: ChangeDetectionStrategy.Eager,
  // No RouterModule: its routerLink would also apply to `app-button` itself,
  // a second Tab stop.
  imports: [ButtonComponent, ResumeDownloadComponent],
  templateUrl: './homepage-opening.component.html',
  styleUrl: './homepage-opening.component.css',
})
export class HomepageOpeningComponent {
  protected readonly language = inject(LanguageService);
  protected readonly texts = OPENING_TEXTS;
  protected readonly downloadText = RESUME_PDF_TEXTS.homeButton;
}
