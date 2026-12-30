// Which icon each name shows. Expected ids are written out here and read from
// the package, so these tests do not depend on how the component finds them.
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  SimpleIcon,
  siAngular,
  siCss,
  siExpo,
  siExpress,
  siFigma,
  siGit,
  siHtml5,
  siIonic,
  siJasmine,
  siJavascript,
  siJest,
  siMongodb,
  siMongoose,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siReact,
  siReactivex,
  siTailwindcss,
  siTypescript,
  siWordpress,
} from 'simple-icons';

import { simpleIconsSlugs } from '../../../core/utils/simple-icons-slugs/simple-icons-slugs';
import { SimpleIconsComponent } from './simple-icons.component';

const NAMED_ICONS: [string, SimpleIcon][] = [
  ['Node.js', siNodedotjs],
  ['Angular', siAngular],
  ['TypeScript', siTypescript],
  ['CSS', siCss],
  ['HTML', siHtml5],
  ['JavaScript', siJavascript],
  ['Karma', siJasmine],
  ['Jest', siJest],
  ['Git', siGit],
  ['Gist', siGit],
  ['Express.js', siExpress],
  ['MongoDB', siMongodb],
  ['Mongoose', siMongoose],
  ['Nest.js', siNestjs],
  ['RxJS', siReactivex],
  ['React', siReact],
  ['React Native', siReact],
  ['Ionic', siIonic],
  ['Next.js', siNextdotjs],
  ['MySQL', siMysql],
  ['WordPress', siWordpress],
  ['Figma', siFigma],
  ['Tailwind CSS', siTailwindcss],
  ['NativeWind', siTailwindcss],
  ['Expo', siExpo],
];

// 'constructor' is a name every plain object answers to.
const OTHER_NAMES = ['', 'Express', 'angular', 'Rust', 'constructor'];

describe('SimpleIconsComponent icon by name', () => {
  let fixture: ComponentFixture<SimpleIconsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimpleIconsComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(SimpleIconsComponent);
  });

  function render(inputs: Record<string, unknown>): HTMLElement {
    for (const [name, value] of Object.entries(inputs)) {
      fixture.componentRef.setInput(name, value);
    }
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  const title = (page: HTMLElement) =>
    page.querySelector('svg > title')?.textContent;
  const attribute = (page: HTMLElement, selector: string, name: string) =>
    page.querySelector(selector)?.getAttribute(name);

  for (const [name, icon] of NAMED_ICONS) {
    it(`shows the ${icon.slug} icon for "${name}"`, () => {
      const page = render({ iconName: name });

      expect(page.querySelectorAll('svg').length).toBe(1);
      expect(title(page)).toBe(icon.title);
      expect(attribute(page, 'svg > path', 'd')).toBe(icon.path);
      expect(attribute(page, 'svg > path', 'fill')).toBe(`#${icon.hex}`);
    });
  }

  // A name added to the list without importing its icon would show no icon.
  it('draws an icon for every name in the list of names', () => {
    const withoutIcon = Object.keys(simpleIconsSlugs).filter(
      (iconName) => !render({ iconName }).querySelector('svg > path'),
    );

    expect(withoutIcon).toEqual([]);
  });

  for (const name of OTHER_NAMES) {
    it(`draws nothing for "${name}"`, () => {
      const page = render({ iconName: name });

      expect(page.querySelector('svg')).toBeNull();
    });
  }

  it('draws nothing when no name is given', () => {
    expect(render({}).querySelector('svg')).toBeNull();
  });

  it('follows a name that changes after the first render', () => {
    render({ iconName: 'Angular' });
    const page = render({ iconName: 'Expo' });

    expect(title(page)).toBe(siExpo.title);
    expect(attribute(page, 'svg > path', 'd')).toBe(siExpo.path);
    expect(render({ iconName: 'Rust' }).querySelector('svg')).toBeNull();
  });

  it('is 40 wide and high when no size is given', () => {
    const page = render({ iconName: 'Angular' });

    expect(attribute(page, 'svg', 'width')).toBe('40');
    expect(attribute(page, 'svg', 'height')).toBe('40');
  });

  it('takes the size it is given', () => {
    const page = render({ iconName: 'Angular', size: 16 });

    expect(attribute(page, 'svg', 'width')).toBe('16');
    expect(attribute(page, 'svg', 'height')).toBe('16');
  });

  it('fills with the color it is given instead of the brand color', () => {
    const page = render({ iconName: 'Angular', color: 'currentColor' });

    expect(attribute(page, 'svg > path', 'fill')).toBe('currentColor');
  });

  it('keeps the brand color when the given color is empty', () => {
    const page = render({ iconName: 'Angular', color: '' });

    expect(attribute(page, 'svg > path', 'fill')).toBe(`#${siAngular.hex}`);
  });
});
