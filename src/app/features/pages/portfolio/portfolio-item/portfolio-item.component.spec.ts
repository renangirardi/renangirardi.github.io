import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';

import { PortfolioItemComponent } from './portfolio-item.component';
import { PortfolioItem } from '../../../../core/models/portfolio-item';
import { PortfolioService } from '../../../../core/services/portfolio.service';
import { deferred } from '../../../../../testing/deferred';

describe('PortfolioItemComponent', () => {
  let component: PortfolioItemComponent;
  let fixture: ComponentFixture<PortfolioItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PortfolioItemComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PortfolioItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

describe('PortfolioItemComponent when the data arrives', () => {
  it('shows the project of the address without a manual change detection', async () => {
    const project = deferred<PortfolioItem>();
    const getByRoute = jasmine
      .createSpy('getPortfolioItemByRoute')
      .and.returnValue(project.promise);
    await TestBed.configureTestingModule({
      imports: [PortfolioItemComponent],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({ route: 'invented-project' }),
            },
          },
        },
        {
          provide: PortfolioService,
          useValue: { getPortfolioItemByRoute: getByRoute },
        },
      ],
    }).compileComponents();
    const fixture = TestBed.createComponent(PortfolioItemComponent);
    fixture.autoDetectChanges();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.textContent).not.toContain('Invented');

    project.resolve({
      title: 'Invented Project',
      year: '2001',
      summary: 'Invented summary',
      route: 'invented-project',
      description: 'Invented description',
      imageUrls: ['fake-image-1.png'],
      features: [],
      technologies: [],
      links: [],
    });
    await fixture.whenStable();

    expect(getByRoute).toHaveBeenCalledWith('invented-project');
    expect(page.querySelector('h1')?.textContent).toContain('Invented Project');
    expect(page.textContent).toContain('Invented description');
  });
});
