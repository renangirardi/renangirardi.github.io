import { ChangeDetectionStrategy, Component } from '@angular/core';

import { HomepageOpeningComponent } from './homepage-opening/homepage-opening.component';
import { HomepageApproachComponent } from './homepage-approach/homepage-approach.component';
import { HomepageCvComponent } from './homepage-cv/homepage-cv.component';
import { HomepageProjectsComponent } from './homepage-projects/homepage-projects.component';

@Component({
  selector: 'app-homepage',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    HomepageOpeningComponent,
    HomepageProjectsComponent,
    HomepageApproachComponent,
    HomepageCvComponent,
  ],
  templateUrl: './homepage.component.html',
  styleUrl: './homepage.component.css',
})
export class HomepageComponent {}
