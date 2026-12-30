import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';

import { HomepageAboutComponent } from './homepage-about.component';
import { mountOnHome } from '../../../../../testing/mount-on-home';

describe('HomepageAboutComponent', () => {
  let component: HomepageAboutComponent;
  let fixture: ComponentFixture<HomepageAboutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomepageAboutComponent, RouterModule.forRoot([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HomepageAboutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

describe('HomepageAboutComponent links', () => {
  const destinations = [['Learn more about me', '/about-me']];

  for (const [label, address] of destinations) {
    it(`leads from Home to ${address} with "${label}"`, async () => {
      const home = await mountOnHome(HomepageAboutComponent);

      expect(await home.addressAfterClicking(label)).toBe(address);
    });
  }
});
