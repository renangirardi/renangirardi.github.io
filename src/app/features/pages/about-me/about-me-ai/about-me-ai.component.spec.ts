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

  it('should render two image galleries with correct galleryImages input', () => {
    const galleries = fixture.debugElement.queryAll(
      By.directive(ImageGalleryComponent),
    );
    expect(galleries.length).toBe(2);

    const firstGallery = galleries[0]
      .componentInstance as ImageGalleryComponent;
    const secondGallery = galleries[1]
      .componentInstance as ImageGalleryComponent;

    expect(firstGallery.galleryImages).toBe('about-me-1');
    expect(secondGallery.galleryImages).toBe('about-me-2');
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
