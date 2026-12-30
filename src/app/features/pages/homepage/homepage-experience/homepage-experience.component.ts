import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { EXPERIENCE_TEXTS } from '../../../../core/content/experience-texts';
import { LanguageService } from '../../../../core/services/language.service';

@Component({
  selector: 'app-homepage-experience',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './homepage-experience.component.html',
  styleUrl: './homepage-experience.component.css',
})
export class HomepageExperienceComponent {
  protected readonly language = inject(LanguageService);
  protected readonly texts = EXPERIENCE_TEXTS;
}
