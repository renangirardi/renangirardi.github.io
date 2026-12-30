import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';

import { HomepageOpeningComponent } from './homepage-opening.component';
import { mountOnHome } from '../../../../../testing/mount-on-home';

describe('HomepageOpeningComponent', () => {
  let component: HomepageOpeningComponent;
  let fixture: ComponentFixture<HomepageOpeningComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomepageOpeningComponent, RouterModule.forRoot([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HomepageOpeningComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

describe('HomepageOpeningComponent links', () => {
  const destinations = [['See projects', '/projects']];

  for (const [label, address] of destinations) {
    it(`leads from Home to ${address} with "${label}"`, async () => {
      const home = await mountOnHome(HomepageOpeningComponent);

      expect(await home.addressAfterClicking(label)).toBe(address);
    });
  }
});
