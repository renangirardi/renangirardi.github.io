import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';

import { HomepageCvComponent } from './homepage-cv.component';
import { Education } from '../../../../core/models/education';
import { Experience } from '../../../../core/models/experience';
import { EducationService } from '../../../../core/services/education.service';
import { ExperienceService } from '../../../../core/services/experience.service';
import { deferred } from '../../../../../testing/deferred';
import { mountOnHome } from '../../../../../testing/mount-on-home';

describe('HomepageCvComponent', () => {
  let component: HomepageCvComponent;
  let fixture: ComponentFixture<HomepageCvComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomepageCvComponent, RouterModule.forRoot([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HomepageCvComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

describe('HomepageCvComponent when the data arrives', () => {
  const experience: Experience = {
    icon: 'code',
    job: 'Invented Developer',
    company: 'Example Works',
    year: '2020 - 2021',
    city: 'Nowhere',
    description: [],
    skills: [],
    logo: 'example.png',
  };
  const education: Education = {
    icon: 'school',
    course: 'Invented Course',
    university: 'Example University',
    year: '2019',
    description: 'Invented description',
    skills: [],
    logo: 'example.png',
    url: 'https://example.invalid/course',
  };

  it('shows the experience and education items without a manual change detection', async () => {
    const experiences = deferred<Experience[]>();
    const educations = deferred<Education[]>();
    await TestBed.configureTestingModule({
      imports: [HomepageCvComponent, RouterModule.forRoot([])],
      providers: [
        {
          provide: ExperienceService,
          useValue: { getExperienceItems: () => experiences.promise },
        },
        {
          provide: EducationService,
          useValue: { getEducationItems: () => educations.promise },
        },
      ],
    }).compileComponents();
    const fixture = TestBed.createComponent(HomepageCvComponent);
    fixture.autoDetectChanges();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.textContent).not.toContain('Invented');

    experiences.resolve([experience]);
    educations.resolve([education]);
    await fixture.whenStable();

    expect(page.querySelector('.cv-experience')?.textContent).toContain(
      'Invented Developer',
    );
    expect(page.querySelector('.cv-education')?.textContent).toContain(
      'Invented Course',
    );
  });
});

describe('HomepageCvComponent links', () => {
  const destinations = [
    ['View the whole experience', '/resume'],
    ['View all education', '/resume'],
  ];

  for (const [label, address] of destinations) {
    it(`leads from Home to ${address} with "${label}"`, async () => {
      const home = await mountOnHome(HomepageCvComponent);

      expect(await home.addressAfterClicking(label)).toBe(address);
    });
  }
});
