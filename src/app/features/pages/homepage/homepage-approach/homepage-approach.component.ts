import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { APPROACH_TEXTS } from '../../../../core/content/approach-texts';
import { LanguageService } from '../../../../core/services/language.service';

@Component({
  selector: 'app-homepage-approach',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './homepage-approach.component.html',
  styleUrl: './homepage-approach.component.css',
})
export class HomepageApproachComponent {
  protected readonly language = inject(LanguageService);
  protected readonly texts = APPROACH_TEXTS;
}
