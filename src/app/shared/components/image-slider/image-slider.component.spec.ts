import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageSliderComponent } from './image-slider.component';

describe('ImageSliderComponent', () => {
  let component: ImageSliderComponent;
  let fixture: ComponentFixture<ImageSliderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageSliderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImageSliderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

describe('ImageSliderComponent controls over the image', () => {
  it('gives the arrows and the dots a dark background of their own', async () => {
    await TestBed.configureTestingModule({
      imports: [ImageSliderComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(ImageSliderComponent);
    fixture.componentRef.setInput('imagesSrc', ['assets/images/deep-mark.svg']);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;

    for (const control of [
      '.image-slider__controls-arrow',
      '.image-slider__dots',
    ]) {
      expect(getComputedStyle(page.querySelector(control)!).backgroundColor)
        .withContext(control)
        .toBe('rgba(3, 13, 16, 0.8)');
    }
  });
});
