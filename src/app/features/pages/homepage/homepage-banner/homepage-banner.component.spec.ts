import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';

import { HomepageBannerComponent } from './homepage-banner.component';
import { mountOnHome } from '../../../../../testing/mount-on-home';

describe('HomepageBannerComponent', () => {
  let component: HomepageBannerComponent;
  let fixture: ComponentFixture<HomepageBannerComponent>;

  beforeEach(async () => {
    // Keeps the banner's repeating timer, which nothing stops, from starting.
    spyOn(window, 'setInterval');

    await TestBed.configureTestingModule({
      imports: [HomepageBannerComponent, RouterModule.forRoot([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HomepageBannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

describe('HomepageBannerComponent links', () => {
  const destinations = [['View my portfolio', '/portfolio']];

  for (const [label, address] of destinations) {
    it(`leads from Home to ${address} with "${label}"`, async () => {
      // Keeps the banner's repeating timer, which nothing stops, from starting.
      spyOn(window, 'setInterval');
      const home = await mountOnHome(HomepageBannerComponent);

      expect(await home.addressAfterClicking(label)).toBe(address);
    });
  }
});
