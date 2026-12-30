import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';

import { AboutMeComponent } from './about-me.component';
import { AboutMeAiComponent } from './about-me-ai/about-me-ai.component';
import { NextPageComponent } from '../../components/next-page/next-page.component';

describe('AboutMeComponent', () => {
  let component: AboutMeComponent;
  let fixture: ComponentFixture<AboutMeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        AboutMeComponent,
        RouterModule.forRoot([]),
        AboutMeAiComponent,
        NextPageComponent,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AboutMeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the page title "About me" in its h1', () => {
    const headings = fixture.debugElement.queryAll(By.css('h1'));
    expect(headings.length).toBe(1);
    expect(headings[0].nativeElement.textContent.trim()).toBe('About me');
  });

  it('should render the three sections, in order', () => {
    const headings = fixture.debugElement.queryAll(
      By.css('section h1, section h2'),
    );
    expect(
      headings.map((heading) => heading.nativeElement.textContent.trim()),
    ).toEqual(['About me', 'Outside of work', 'Cthulhu, just for fun']);
    expect(fixture.debugElement.queryAll(By.css('section')).length).toBe(3);
  });

  it('should render AboutMeAiComponent', () => {
    const aboutMeAi = fixture.debugElement.query(
      By.directive(AboutMeAiComponent),
    );
    expect(aboutMeAi).toBeTruthy();
  });

  it('should render no NextPageComponent', () => {
    const nextPage = fixture.debugElement.query(
      By.directive(NextPageComponent),
    );
    expect(nextPage).toBeNull();
  });
});
