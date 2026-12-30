import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TagComponent } from './tag.component';

describe('TagComponent', () => {
  let component: TagComponent;
  let fixture: ComponentFixture<TagComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TagComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TagComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

describe('TagComponent on the dark theme', () => {
  it('writes icon and label light on a dark tag with a control border', async () => {
    await TestBed.configureTestingModule({
      imports: [TagComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(TagComponent);
    fixture.componentRef.setInput('tag', 'Angular');
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    const style = (selector: string) =>
      getComputedStyle(page.querySelector(selector)!);

    expect(style('.tag').backgroundColor).toBe('rgb(3, 13, 16)');
    expect(style('.tag').borderTopColor).toBe('rgb(79, 138, 134)');
    expect(style('.tag-label').color).toBe('rgb(234, 244, 241)');
    expect(style('app-simple-icons').color).toBe('rgb(234, 244, 241)');
  });
});
