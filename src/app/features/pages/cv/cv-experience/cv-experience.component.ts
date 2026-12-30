import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { RESUME_EXPERIENCE_TEXTS } from '../../../../core/content/resume-experience-texts';
import { LanguageService } from '../../../../core/services/language.service';

@Component({
  selector: 'app-cv-experience',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './cv-experience.component.html',
  styleUrl: './cv-experience.component.css',
})
export class CvExperienceComponent {
  protected readonly language = inject(LanguageService);
  protected readonly texts = RESUME_EXPERIENCE_TEXTS;
}
