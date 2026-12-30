import { TestBed } from '@angular/core/testing';
import { EducationService } from './education.service';

describe('EducationService', () => {
  let service: EducationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EducationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getEducationItems', () => {
    it('should return an array of education items', async () => {
      const items = await service.getEducationItems();
      expect(Array.isArray(items)).toBeTrue();
      expect(items.length).toBeGreaterThan(0);
    });

    it('should return education items with required properties', async () => {
      const items = await service.getEducationItems();
      expect(items[0]).toEqual(
        jasmine.objectContaining({
          icon: jasmine.any(String),
          course: jasmine.any(String),
          university: jasmine.any(String),
          year: jasmine.any(String),
          description: jasmine.any(String),
          skills: jasmine.any(Array),
          logo: jasmine.any(String),
          url: jasmine.any(String),
        }),
      );
    });
  });

  describe('getCertificates', () => {
    it('should return an array of certificates', async () => {
      const certs = await service.getCertificates();
      expect(Array.isArray(certs)).toBeTrue();
      expect(certs.length).toBeGreaterThan(0);
    });

    it('should return certificates with required properties', async () => {
      const certs = await service.getCertificates();
      expect(certs[0]).toEqual(
        jasmine.objectContaining({
          name: jasmine.any(String),
          year: jasmine.any(Number),
          institution: jasmine.any(String),
          url: jasmine.any(String),
        }),
      );
    });
  });

  it('gives the next call unchanged degrees after the returned ones are changed', async () => {
    const degrees = await service.getEducationItems();
    const original = structuredClone(degrees);

    degrees[0].course = 'Changed';
    degrees[0].skills.push('Changed');
    degrees.pop();

    expect(await service.getEducationItems()).toEqual(original);
  });

  it('gives the next call unchanged certificates after the returned ones are changed', async () => {
    const certificates = await service.getCertificates();
    const original = structuredClone(certificates);

    certificates[0].name = 'Changed';
    certificates.pop();

    expect(await service.getCertificates()).toEqual(original);
  });
});
