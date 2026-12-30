import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';

import { HomepageOpeningComponent } from './homepage-opening/homepage-opening.component';
import { HomepageAboutComponent } from './homepage-about/homepage-about.component';
import { HomepageAiComponent } from './homepage-ai/homepage-ai.component';
import { HomepageCvComponent } from './homepage-cv/homepage-cv.component';
import { HomepagePortfolioComponent } from './homepage-portfolio/homepage-portfolio.component';

@Component({
  selector: 'app-homepage',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    HomepageOpeningComponent,
    HomepageAboutComponent,
    HomepageAiComponent,
    HomepageCvComponent,
    HomepagePortfolioComponent,
    NgIf,
    CommonModule,
  ],
  templateUrl: './homepage.component.html',
  styleUrl: './homepage.component.css',
})
export class HomepageComponent {
  showPortfolio = false;
}
