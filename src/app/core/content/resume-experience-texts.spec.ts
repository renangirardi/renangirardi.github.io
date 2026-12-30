// The `resume-experience` Brief, criterion 4: the Résumé and Home tell the same
// list of jobs.
import { EXPERIENCE_TEXTS } from './experience-texts';
import { RESUME_EXPERIENCE_TEXTS } from './resume-experience-texts';

describe('The jobs of the Résumé and of Home', () => {
  for (const language of ['en', 'pt-BR'] as const) {
    it(`have the same titles, in the same order, in ${language}`, () => {
      const resume = RESUME_EXPERIENCE_TEXTS.jobs.map((e) => e.job[language]);
      const home = EXPERIENCE_TEXTS.jobs.map((e) => e.job[language]);

      expect(home.length).toBeGreaterThan(0);
      expect(resume).toEqual(home);
    });
  }

  it('have the same companies, in the same order', () => {
    const resume = RESUME_EXPERIENCE_TEXTS.jobs.map((e) => e.company);
    const home = EXPERIENCE_TEXTS.jobs.map((e) => e.company);

    expect(home.length).toBeGreaterThan(0);
    expect(resume).toEqual(home);
  });
});
