import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';

import { FadeInDirective } from '../../../../core/directives/fade-in.directive';

import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { LanguageService } from '../../../../core/services/language.service';

@Component({
  selector: 'app-homepage-about',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [RouterModule, ButtonComponent, FadeInDirective],
  templateUrl: './homepage-about.component.html',
  styleUrl: './homepage-about.component.css'
})
export class HomepageAboutComponent {
  protected readonly language = inject(LanguageService);
}
