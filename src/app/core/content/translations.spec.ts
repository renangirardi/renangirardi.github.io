// The check for missing translations. A missing side does not compile; this
// catches an empty one. Add to the object every new set of translated texts.
import { listBlankTexts } from '../utils/translated-text/translated-text';
import { ABOUT_TEXTS } from './about-texts';
import { APPROACH_TEXTS } from './approach-texts';
import { EXPERIENCE_TEXTS } from './experience-texts';
import { GALLERY_IMAGES } from './gallery-images';
import { INTERFACE_TEXTS } from './interface-texts';
import { NOT_FOUND_TEXTS } from './not-found-texts';
import { OPENING_TEXTS } from './opening-texts';
import { PROJECTS_TEXTS } from './projects-texts';
import { RESUME_PDF_TEXTS } from './resume-pdf-texts';
import { RESUME_CERTIFICATES_TEXTS } from './resume-certificates-texts';
import { RESUME_EDUCATION_TEXTS } from './resume-education-texts';
import { RESUME_EXPERIENCE_TEXTS } from './resume-experience-texts';
import { RESUME_SKILLS_TEXTS } from './resume-skills-texts';
import { RESUME_SUMMARY_TEXTS } from './resume-summary-texts';

describe('Texts in two languages', () => {
  it('have both languages filled in', () => {
    const blank = listBlankTexts({
      INTERFACE_TEXTS,
      NOT_FOUND_TEXTS,
      OPENING_TEXTS,
      PROJECTS_TEXTS,
      APPROACH_TEXTS,
      ABOUT_TEXTS,
      EXPERIENCE_TEXTS,
      RESUME_EXPERIENCE_TEXTS,
      RESUME_CERTIFICATES_TEXTS,
      RESUME_EDUCATION_TEXTS,
      RESUME_SKILLS_TEXTS,
      RESUME_SUMMARY_TEXTS,
      RESUME_PDF_TEXTS,
      GALLERY_IMAGES,
    });

    expect(blank)
      .withContext(`no translation for ${blank.join(', ')}`)
      .toEqual([]);
  });
});
