import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';

import { HomepageComponent } from './homepage.component';
import { fakeFetch } from '../../../../testing/fake-fetch';

describe('HomepageComponent', () => {
  let component: HomepageComponent;
  let fixture: ComponentFixture<HomepageComponent>;

  beforeEach(async () => {
    fakeFetch([]);
    // Keeps the banner's repeating timer, which nothing stops, from starting.
    spyOn(window, 'setInterval');

    await TestBed.configureTestingModule({
      imports: [HomepageComponent, RouterModule.forRoot([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HomepageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
