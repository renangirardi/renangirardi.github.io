import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Education } from '../../../../../core/models/education';
import { FadeInDirective } from '../../../../../core/directives/fade-in.directive';

import { TagComponent } from '../../../../../shared/components/tag/tag.component';

@Component({
  selector: 'app-cv-education-item',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [CommonModule, TagComponent, FadeInDirective],
  templateUrl: './cv-education-item.component.html',
  styleUrl: './cv-education-item.component.css',
})
export class CvEducationItemComponent {
  @Input() educationItem: Education = {
    icon: '',
    course: '',
    university: '',
    year: '',
    description: '',
    skills: [],
    logo: '',
    url: '',
  };
}
