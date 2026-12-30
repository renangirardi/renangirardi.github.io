import { ChangeDetectionStrategy, Component } from '@angular/core';

import { InnerBannerComponent } from '../../components/inner-banner/inner-banner.component';
import { CvCertificatesComponent } from './cv-certificates/cv-certificates.component';
import { CvEducationComponent } from './cv-education/cv-education.component';
import { CvExperienceComponent } from './cv-experience/cv-experience.component';
import { CvSkillsComponent } from './cv-skills/cv-skills.component';
import { CvSummaryComponent } from './cv-summary/cv-summary.component';
import { NextPageComponent } from '../../components/next-page/next-page.component';

@Component({
  selector: 'app-cv',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    InnerBannerComponent,
    CvEducationComponent,
    CvCertificatesComponent,
    CvExperienceComponent,
    CvSkillsComponent,
    CvSummaryComponent,
    NextPageComponent,
  ],
  templateUrl: './cv.component.html',
  styleUrl: './cv.component.css',
})
export class CvComponent {}
