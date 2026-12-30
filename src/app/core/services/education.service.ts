import { Injectable } from '@angular/core';

import { CERTIFICATES } from '../content/certificates';
import { EDUCATION } from '../content/education';
import { Certificate } from '../models/certificate';
import { Education } from '../models/education';

@Injectable({
  providedIn: 'root',
})
export class EducationService {
  async getEducationItems(): Promise<Education[]> {
    return structuredClone(EDUCATION);
  }

  async getCertificates(): Promise<Certificate[]> {
    return structuredClone(CERTIFICATES);
  }
}
