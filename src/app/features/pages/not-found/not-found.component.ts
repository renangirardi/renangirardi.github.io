import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { NOT_FOUND_TEXTS } from '../../../core/content/not-found-texts';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-not-found',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [RouterLink],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.css',
})
export class NotFoundComponent {
  protected readonly language = inject(LanguageService);
  protected readonly texts = NOT_FOUND_TEXTS;
}
