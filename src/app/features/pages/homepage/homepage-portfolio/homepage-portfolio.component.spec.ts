import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';

import { HomepagePortfolioComponent } from './homepage-portfolio.component';
import { mountOnHome } from '../../../../../testing/mount-on-home';

describe('HomepagePortfolioComponent', () => {
  let component: HomepagePortfolioComponent;
  let fixture: ComponentFixture<HomepagePortfolioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomepagePortfolioComponent, RouterModule.forRoot([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HomepagePortfolioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

describe('HomepagePortfolioComponent links', () => {
  const destinations = [['Explore Portfolio', '/projects']];

  for (const [label, address] of destinations) {
    it(`leads from Home to ${address} with "${label}"`, async () => {
      const home = await mountOnHome(HomepagePortfolioComponent);

      expect(await home.addressAfterClicking(label)).toBe(address);
    });
  }
});

// Criterion 1 of the `portuguese-addresses` Brief. Home holds this section back,
// so the test of the whole site does not reach it.
describe('HomepagePortfolioComponent links on the Portuguese Home', () => {
  let languageBefore: string;

  beforeEach(() => {
    languageBefore = document.documentElement.lang;
  });

  afterEach(() => {
    document.documentElement.lang = languageBefore;
  });

  it('leads from /pt to /pt/projects with "Explore Portfolio"', async () => {
    const home = await mountOnHome(HomepagePortfolioComponent, '/pt');

    expect(await home.addressAfterClicking('Explore Portfolio')).toBe(
      '/pt/projects',
    );
  });
});
