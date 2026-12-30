import { TestBed } from '@angular/core/testing';
import { ExperienceService } from './experience.service';
import { Experience } from '../models/experience';

describe('ExperienceService', () => {
  let service: ExperienceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExperienceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getExperienceItems', () => {
    it('should return an array of experience items', async () => {
      const items = await service.getExperienceItems();
      expect(Array.isArray(items)).toBeTrue();
      expect(items.length).toBeGreaterThan(0);
    });

    it('should return experience items with required properties', async () => {
      const items = await service.getExperienceItems();
      items.forEach((item) => {
        expect(item.icon).toBeDefined();
        expect(item.job).toBeDefined();
        expect(item.company).toBeDefined();
        expect(item.year).toBeDefined();
        expect(item.city).toBeDefined();
        expect(Array.isArray(item.description)).toBeTrue();
        expect(Array.isArray(item.skills)).toBeTrue();
        expect(item.logo).toBeDefined();
      });
    });

    it('should not mutate experienceItems when getExperienceItems is called', async () => {
      const items = await service.getExperienceItems();
      items.push({} as Experience);
      expect(
        await service.getExperienceItems().then((i) => i.length),
      ).not.toEqual(items.length);
    });
  });

  describe('on the real content', () => {
    it('lists Angular in the skills of a job at Dell Technologies', async () => {
      const jobs = await service.getExperienceItems();

      const dellSkills = jobs
        .filter((job) => job.company === 'Dell Technologies')
        .flatMap((job) => job.skills);

      expect(dellSkills).toContain('Angular');
    });

    it('has a unique title for every job', async () => {
      const titles = (await service.getExperienceItems()).map((job) => job.job);

      const repeated = titles.filter((title, i) => titles.indexOf(title) !== i);

      expect(titles.length).toBeGreaterThan(0);
      expect(repeated).toEqual([]);
    });

    it('has at least one skill in every job, none of them blank', async () => {
      const jobs = await service.getExperienceItems();

      expect(jobs.length).toBeGreaterThan(0);
      jobs.forEach((job) => {
        expect(job.skills.length).withContext(job.job).toBeGreaterThan(0);
        expect(job.skills.filter((skill) => !skill.trim()))
          .withContext(job.job)
          .toEqual([]);
      });
    });

    it('has at least one description in every job, none of them blank', async () => {
      const jobs = await service.getExperienceItems();

      expect(jobs.length).toBeGreaterThan(0);
      jobs.forEach((job) => {
        expect(job.description.length).withContext(job.job).toBeGreaterThan(0);
        expect(job.description.filter((text) => !text.trim()))
          .withContext(job.job)
          .toEqual([]);
      });
    });
  });

  it('gives the next call unchanged jobs after the returned ones are changed', async () => {
    const jobs = await service.getExperienceItems();
    const original = structuredClone(jobs);

    jobs[0].job = 'Changed';
    jobs[0].skills.push('Changed');
    jobs.pop();

    expect(await service.getExperienceItems()).toEqual(original);
  });
});
