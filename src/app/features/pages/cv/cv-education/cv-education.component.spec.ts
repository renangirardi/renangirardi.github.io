import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { CvEducationComponent } from './cv-education.component';
import { EducationService } from '../../../../core/services/education.service';
import { Education } from '../../../../core/models/education';
import { Certificate } from '../../../../core/models/certificate';
import { deferred } from '../../../../../testing/deferred';

// mock data
const mockEducationItems: Education[] = [
  {
    icon: 'school',
    course: 'CS',
    university: 'Uni A',
    year: '2020',
    description: 'desc',
    skills: [],
    logo: 'logo-a.png',
    url: 'http://unia.com',
  },
  {
    icon: 'code',
    course: 'SE',
    university: 'Uni B',
    year: '2021',
    description: 'desc',
    skills: [],
    logo: 'logo-b.png',
    url: 'http://unib.com',
  },
];

const mockCertificates: Certificate[] = [
  { name: 'Angular Basics', year: 2022, institution: 'Coursera', url: '#' },
  { name: 'TypeScript Advanced', year: 2023, institution: 'Udemy', url: '#' },
  { name: 'AI Fundamentals', year: 2021, institution: 'edX', url: '#' },
];

class MockEducationService {
  getEducationItems() {
    return Promise.resolve(mockEducationItems);
  }
  getCertificates() {
    return Promise.resolve([...mockCertificates]); // clone
  }
}

describe('CvEducationComponent', () => {
  let component: CvEducationComponent;
  let fixture: ComponentFixture<CvEducationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CvEducationComponent],
      providers: [
        { provide: EducationService, useClass: MockEducationService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CvEducationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load education items and certificates from service on init', () => {
    expect(component.educationItems.length).toBe(mockEducationItems.length);
    expect(component.certificates.length).toBe(mockCertificates.length);
    expect(component.sortedCertificates.length).toBe(mockCertificates.length);
  });

  it('should render education items', () => {
    const items = fixture.debugElement.queryAll(
      By.css('app-cv-education-item'),
    );
    expect(items.length).toBe(mockEducationItems.length);
  });

  it('should render certificates initially', () => {
    const certs = fixture.debugElement.queryAll(
      By.css('app-cv-education-certificate'),
    );
    expect(certs.length).toBe(mockCertificates.length);
  });

  it('should sort certificates by name', async () => {
    const event = { target: { value: 'name' } } as unknown as Event;
    await component.sortCertificates(event);

    const sorted = [...mockCertificates].sort((a, b) =>
      a.name.localeCompare(b.name),
    );
    expect(component.sortedCertificates.map((c) => c.name)).toEqual(
      sorted.map((c) => c.name),
    );
  });

  it('should sort certificates by year (desc)', async () => {
    const event = { target: { value: 'year' } } as unknown as Event;
    await component.sortCertificates(event);

    const sorted = [...mockCertificates].sort((a, b) => b.year - a.year);
    expect(component.sortedCertificates.map((c) => c.year)).toEqual(
      sorted.map((c) => c.year),
    );
  });

  it('should sort certificates by institution', async () => {
    const event = { target: { value: 'institution' } } as unknown as Event;
    await component.sortCertificates(event);

    const sorted = [...mockCertificates].sort((a, b) =>
      a.institution.localeCompare(b.institution),
    );
    expect(component.sortedCertificates.map((c) => c.institution)).toEqual(
      sorted.map((c) => c.institution),
    );
  });
});

describe('CvEducationComponent when the data arrives', () => {
  it('shows the education item and the certificate without a manual change detection', async () => {
    const educations = deferred<Education[]>();
    const certificates = deferred<Certificate[]>();
    await TestBed.configureTestingModule({
      imports: [CvEducationComponent],
      providers: [
        {
          provide: EducationService,
          useValue: {
            getEducationItems: () => educations.promise,
            getCertificates: () => certificates.promise,
          },
        },
      ],
    }).compileComponents();
    const fixture = TestBed.createComponent(CvEducationComponent);
    fixture.autoDetectChanges();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('app-cv-education-item')).toBeNull();
    expect(page.querySelector('app-cv-education-certificate')).toBeNull();

    educations.resolve([mockEducationItems[0]]);
    certificates.resolve([mockCertificates[0]]);
    await fixture.whenStable();

    expect(page.querySelector('.cv__course')?.textContent).toBe('CS');
    expect(
      page.querySelector('.cv-education-certificate__title')?.textContent,
    ).toBe('Angular Basics');
  });
});

describe('CvEducationComponent on the real certificates', () => {
  it('shows the same order after sorting by name and then by year as by year alone', async () => {
    await TestBed.configureTestingModule({
      imports: [CvEducationComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(CvEducationComponent);
    const page = fixture.nativeElement as HTMLElement;
    const settle = async () => {
      await fixture.whenStable();
      fixture.detectChanges();
    };
    const sortBy = async (value: string) => {
      const select = page.querySelector<HTMLSelectElement>('#sort-by')!;
      select.value = value;
      select.dispatchEvent(new Event('change'));
      await settle();
      return Array.from(
        page.querySelectorAll('.cv-education-certificate__title'),
        (title) => title.textContent,
      );
    };
    fixture.detectChanges();
    await settle();

    const byYear = await sortBy('year');
    const byName = await sortBy('name');
    const byNameThenYear = await sortBy('year');

    expect(byYear.length).toBeGreaterThan(0);
    expect(byName).not.toEqual(byYear);
    expect(byNameThenYear).toEqual(byYear);
  });
});

describe('CvEducationComponent certificate order list', () => {
  it('is light on dark, closed and open, with a control border', async () => {
    await TestBed.configureTestingModule({
      imports: [CvEducationComponent],
      providers: [
        { provide: EducationService, useClass: MockEducationService },
      ],
    }).compileComponents();
    const fixture = TestBed.createComponent(CvEducationComponent);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    const select = getComputedStyle(page.querySelector('select')!);
    const option = getComputedStyle(page.querySelector('option')!);

    for (const style of [select, option]) {
      expect(style.backgroundColor).toBe('rgb(10, 34, 39)');
      expect(style.color).toBe('rgb(234, 244, 241)');
    }
    expect(select.borderTopColor).toBe('rgb(79, 138, 134)');
  });
});
