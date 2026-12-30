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
});
