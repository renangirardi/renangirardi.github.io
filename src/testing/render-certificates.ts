// The certificates of the Résumé alone, for their layout specs.
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CvCertificatesComponent } from '../app/features/pages/cv/cv-certificates/cv-certificates.component';
import { LanguageService } from '../app/core/services/language.service';

let fixture: ComponentFixture<CvCertificatesComponent>;

export async function renderCertificates(
  open = false,
  language: 'en' | 'pt-BR' = 'en',
): Promise<HTMLElement> {
  spyOnProperty(LanguageService.prototype, 'current').and.returnValue(language);
  await TestBed.configureTestingModule({
    imports: [CvCertificatesComponent],
  }).compileComponents();
  fixture = TestBed.createComponent(CvCertificatesComponent);
  fixture.detectChanges();
  const page: HTMLElement = fixture.nativeElement;
  if (open) toggle(page);
  return page;
}

export function toggle(page: HTMLElement): void {
  page.querySelector('button')!.click();
  fixture.detectChanges();
}
