import { ChangeDetectionStrategy, Component } from '@angular/core';

import { FadeInDirective } from '../../../../core/directives/fade-in.directive';

@Component({
  selector: 'app-homepage-ai',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [FadeInDirective],
  templateUrl: './homepage-ai.component.html',
  styleUrl: './homepage-ai.component.css'
})
export class HomepageAiComponent {

}
