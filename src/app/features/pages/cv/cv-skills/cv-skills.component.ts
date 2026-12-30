import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { RESUME_SKILLS_TEXTS } from '../../../../core/content/resume-skills-texts';
import { LanguageService } from '../../../../core/services/language.service';
import type { TranslatedText } from '../../../../core/utils/translated-text/translated-text';

@Component({
  selector: 'app-cv-skills',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './cv-skills.component.html',
  styleUrl: './cv-skills.component.css',
})
export class CvSkillsComponent {
  protected readonly language = inject(LanguageService);
  protected readonly texts = RESUME_SKILLS_TEXTS;

  protected label(item: TranslatedText | string): string {
    return typeof item === 'string' ? item : this.language.text(item);
  }
}
