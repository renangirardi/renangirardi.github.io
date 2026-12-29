import { TestBed } from '@angular/core/testing';
import { ExperienceService } from './experience.service';
import { Experience } from '../models/experience';
import { fakeFetch } from '../../../testing/fake-fetch';
import { takeViolations } from '../../../testing/network-violations';

const fakeExperiences: Experience[] = [
  {
    icon: 'code',
    job: 'Invented Developer',
    company: 'Example Works',
    year: '2020 - 2021',
    city: 'Nowhere',
    description: ['Wrote invented code'],
    skills: ['TypeScript'],
    logo: 'example.png',
  },
  {
    icon: 'school',
    job: 'Invented Intern',
    company: 'Sample Labs',
    year: '2019 - 2020',
    city: 'Elsewhere',
    description: ['Tested invented code'],
    skills: ['Angular'],
    logo: 'sample.png',
  },
];

describe('ExperienceService', () => {
  let service: ExperienceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExperienceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('with a faked request', () => {
    beforeEach(() => {
      fakeFetch(fakeExperiences);
    });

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

  it('should return an empty list when the request fails', async () => {
    spyOn(window, 'fetch').and.callFake(() =>
      Promise.reject(new TypeError('Network down')),
    );

    expect(await service.getExperienceItems()).toEqual([]);
  });

  it('should be caught by the network guard when fetch has no fake, although the service hides the error', async () => {
    service.experienceUrl = 'https://example.invalid/unfaked.json';

    const items = await service.getExperienceItems();

    expect(items).toEqual([]);
    expect(takeViolations()).toEqual([
      jasmine.stringContaining(
        'fetch without a fake: https://example.invalid/unfaked.json',
      ),
    ]);
  });
});
