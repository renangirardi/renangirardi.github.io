import { Injectable } from '@angular/core';

import { EXPERIENCE } from '../content/experience';
import { Experience } from '../models/experience';

@Injectable({
  providedIn: 'root',
})
export class ExperienceService {
  async getExperienceItems(): Promise<Experience[]> {
    return structuredClone(EXPERIENCE);
  }
}
