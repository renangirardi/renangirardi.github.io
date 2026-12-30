import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { ABOUT_TEXTS } from '../../../core/content/about-texts';
import { LanguageService } from '../../../core/services/language.service';
import { AboutMeAiComponent } from './about-me-ai/about-me-ai.component';

@Component({
  selector: 'app-about-me',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [AboutMeAiComponent],
  templateUrl: './about-me.component.html',
  styleUrls: ['./about-section.css', './about-me.component.css'],
})
export class AboutMeComponent {
  protected readonly language = inject(LanguageService);
  protected readonly texts = ABOUT_TEXTS;
}
