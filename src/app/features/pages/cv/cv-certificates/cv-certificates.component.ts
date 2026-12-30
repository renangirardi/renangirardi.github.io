import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { RESUME_CERTIFICATES_TEXTS } from '../../../../core/content/resume-certificates-texts';
import { LanguageService } from '../../../../core/services/language.service';

@Component({
  selector: 'app-cv-certificates',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [NgTemplateOutlet],
  templateUrl: './cv-certificates.component.html',
  styleUrl: './cv-certificates.component.css',
})
export class CvCertificatesComponent {
  protected readonly language = inject(LanguageService);
  protected readonly texts = RESUME_CERTIFICATES_TEXTS;
  protected readonly count = [
    ...this.texts.highlighted,
    this.texts.others,
  ].reduce((total, group) => total + group.certificates.length, 0);
  protected open = false;
}
