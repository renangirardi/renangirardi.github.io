import { TestBed } from '@angular/core/testing';
import { siAngular } from 'simple-icons';

import { TagComponent } from './tag.component';

describe('TagComponent label and icon', () => {
  async function render(tag: string): Promise<HTMLElement> {
    await TestBed.configureTestingModule({
      imports: [TagComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(TagComponent);
    fixture.componentRef.setInput('tag', tag);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('shows a 16px icon in the text color beside a named technology', async () => {
    const page = await render('Angular');
    const svg = page.querySelector('svg')!;
    const path = svg.querySelector('path')!;

    expect(page.querySelector('.tag-label')!.textContent).toBe('Angular');
    expect(svg.querySelector('title')!.textContent).toBe(siAngular.title);
    expect(path.getAttribute('d')).toBe(siAngular.path);
    expect(path.getAttribute('fill')).toBe('currentColor');
    expect(svg.getAttribute('width')).toBe('16');
    expect(svg.getAttribute('height')).toBe('16');
  });

  it('shows only the label for a name with no icon', async () => {
    const page = await render('Express');

    expect(page.querySelector('.tag-label')!.textContent).toBe('Express');
    expect(page.querySelector('svg')).toBeNull();
  });

  it('draws no icon for an empty tag', async () => {
    const page = await render('');

    expect(page.querySelector('.tag-label')!.textContent).toBe('');
    expect(page.querySelector('svg')).toBeNull();
  });
});
