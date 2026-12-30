import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { RESUME_SUMMARY_TEXTS } from '../../../../core/content/resume-summary-texts';
import { LanguageService } from '../../../../core/services/language.service';
import { FadeInDirective } from '../../../../core/directives/fade-in.directive';

import { SkillBarComponent } from '../../../../shared/components/skill-bar/skill-bar.component';

@Component({
  selector: 'app-cv-summary',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [SkillBarComponent, FadeInDirective],
  templateUrl: './cv-summary.component.html',
  styleUrl: './cv-summary.component.css'
})
export class CvSummaryComponent {
  protected readonly language = inject(LanguageService);
  protected readonly texts = RESUME_SUMMARY_TEXTS;
}
