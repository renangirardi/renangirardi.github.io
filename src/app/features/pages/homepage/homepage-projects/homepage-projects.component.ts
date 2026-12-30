import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PROJECTS_TEXTS } from '../../../../core/content/projects-texts';
import { LanguageService } from '../../../../core/services/language.service';

@Component({
  selector: 'app-homepage-projects',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [RouterLink],
  templateUrl: './homepage-projects.component.html',
  styleUrls: [
    './homepage-projects.component.css',
    './homepage-projects.pictures.css',
  ],
})
export class HomepageProjectsComponent {
  protected readonly language = inject(LanguageService);
  protected readonly texts = PROJECTS_TEXTS;
}
