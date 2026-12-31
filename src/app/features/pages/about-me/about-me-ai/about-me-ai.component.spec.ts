import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { AboutMeAiComponent } from './about-me-ai.component';
import { ImageGalleryComponent } from '../../../../shared/components/image-gallery/image-gallery.component';

describe('AboutMeAiComponent', () => {
  let component: AboutMeAiComponent;
  let fixture: ComponentFixture<AboutMeAiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutMeAiComponent, ImageGalleryComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AboutMeAiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render one image gallery', () => {
    const galleries = fixture.debugElement.queryAll(
      By.directive(ImageGalleryComponent),
    );
    expect(galleries.length).toBe(1);
  });

  it('should have a link to Instagram profile', () => {
    const link = fixture.debugElement.query(
      By.css('a[href="https://www.instagram.com/ai.cthulhu"]'),
    );
    expect(link).toBeTruthy();
    expect(link.nativeElement.textContent).toContain('@ai.cthulhu');
  });
});

describe('AboutMeAiComponent on the dark theme', () => {
  let page: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutMeAiComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(AboutMeAiComponent);
    fixture.detectChanges();
    page = fixture.nativeElement;
  });

  it('writes the Instagram link yellow', () => {
    expect(getComputedStyle(page.querySelector('a')!).color).toBe(
      'rgb(246, 203, 69)',
    );
  });
});
