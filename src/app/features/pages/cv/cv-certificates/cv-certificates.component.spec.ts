import { TestBed } from '@angular/core/testing';

import { CvCertificatesComponent } from './cv-certificates.component';

describe('CvCertificatesComponent name', () => {
  it('is white with a yellow underline', async () => {
    await TestBed.configureTestingModule({
      imports: [CvCertificatesComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(CvCertificatesComponent);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;

    const link = getComputedStyle(page.querySelector('a')!);

    expect(link.color).toBe('rgb(255, 255, 255)');
    expect(link.textDecorationLine).toBe('underline');
    expect(link.textDecorationColor).toBe('rgb(246, 203, 69)');
  });
});
