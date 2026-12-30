import { TestBed } from '@angular/core/testing';

import { CvEducationComponent } from './cv-education.component';

describe('CvEducationComponent logo tile', () => {
  it('stays white behind the dark university logos', async () => {
    await TestBed.configureTestingModule({
      imports: [CvEducationComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(CvEducationComponent);
    fixture.detectChanges();
    const tile = (fixture.nativeElement as HTMLElement).querySelector(
      'img',
    )!.parentElement!;

    expect(getComputedStyle(tile).backgroundColor).toBe('rgb(255, 255, 255)');
  });
});
