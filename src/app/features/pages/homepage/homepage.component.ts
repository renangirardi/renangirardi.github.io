import { ChangeDetectionStrategy, Component } from '@angular/core';

import { HomepageOpeningComponent } from './homepage-opening/homepage-opening.component';
import { HomepageAboutComponent } from './homepage-about/homepage-about.component';
import { HomepageAiComponent } from './homepage-ai/homepage-ai.component';
import { HomepageCvComponent } from './homepage-cv/homepage-cv.component';
import { HomepageProjectsComponent } from './homepage-projects/homepage-projects.component';

@Component({
  selector: 'app-homepage',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    HomepageOpeningComponent,
    HomepageProjectsComponent,
    HomepageAboutComponent,
    HomepageAiComponent,
    HomepageCvComponent,
  ],
  templateUrl: './homepage.component.html',
  styleUrl: './homepage.component.css',
})
export class HomepageComponent {}
