import { findLooseStyles, listDefinedVariables } from './find-loose-styles';

const find = (file: string, source: string, variables: string[] = []) =>
  findLooseStyles(file, source, new Set(variables));

describe('findLooseStyles in CSS', () => {
  const written = [
    ['a short hex color', 'a { color: #fff; }', '#fff'],
    ['a hex color with alpha', 'a { color: #030d10cc; }', '#030d10cc'],
    ['rgb()', 'a { color: rgb(1 2 3); }', 'rgb('],
    [
      'rgba() in a gradient',
      'a { b: linear-gradient(rgba(1,2,3,.5)); }',
      'rgba(',
    ],
    ['hsl()', 'a { color: hsl(10 20% 30%); }', 'hsl('],
    ['a color name', 'a { color: darkblue; }', 'darkblue'],
    ['a color name in capitals', 'a { color: RED }', 'RED'],
    ['a color name in a shorthand', 'a { border: 1px solid white; }', 'white'],
    ['a font family', 'a { font-family: Poppins; }', 'font Poppins'],
    [
      'a second family after the token',
      'a { font-family: var(--font-family), Arial; }',
      'font var(--font-family), Arial',
    ],
  ];
  for (const [what, source, finding] of written) {
    it(`reports ${what}`, () => {
      expect(find('a.css', source, ['--font-family'])).toEqual([finding]);
    });
  }

  it('accepts the tokens, the icon font and the keywords that are not colors', () => {
    const source = `a {
      color: var(--color-text);
      background: transparent;
      border-color: currentColor;
      fill: inherit;
      font-family: var(--font-family);
      white-space: nowrap;
    }
    b { font-family: 'Material Symbols Outlined'; }`;

    expect(find('a.css', source, ['--color-text', '--font-family'])).toEqual(
      [],
    );
  });

  it('ignores comments, address parts and selectors that look like colors', () => {
    const source = `/* color: #fff; */
      #add { background-image: url(/red.png); }
      .red:hover { display: none; }`;

    expect(find('a.css', source)).toEqual([]);
  });

  it('reports nothing for an empty file', () => {
    expect(find('a.css', '')).toEqual([]);
  });
});

describe('findLooseStyles in templates', () => {
  const written = [
    ['a style attribute', '<p style="color: #000">x</p>', '#000'],
    ['an SVG fill', '<path fill="white" />', 'white'],
    ['a style binding', `<p [style.color]="'red'"></p>`, 'red'],
    ['a style block', '<style>a { color: red }</style>', 'red'],
    ['a font face attribute', '<font face="Arial">x</font>', 'font Arial'],
    [
      'a Google Fonts text family',
      '<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400" />',
      'font Poppins',
    ],
  ];
  for (const [what, source, finding] of written) {
    it(`reports ${what}`, () => {
      expect(find('a.html', source)).toEqual([finding]);
    });
  }

  it('accepts visible words, comments and the icon font request', () => {
    const source = `<p>Gold, red and #fff</p>
      <!-- <p style="color: red"></p> -->
      <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz@24" />`;

    expect(find('a.html', source)).toEqual([]);
  });
});

describe('findLooseStyles in code', () => {
  const written = [
    ['a hex color', `const a = '#f6cb45';`, '#f6cb45'],
    ['rgb() in a template literal', 'const a = `rgb(${b})`;', 'rgb('],
    ['a string that is only a color name', `el.style.color = 'red';`, 'red'],
  ];
  for (const [what, source, finding] of written) {
    it(`reports ${what}`, () => {
      expect(find('a.ts', source)).toEqual([finding]);
    });
  }

  it('accepts colors in comments and names inside a sentence', () => {
    const source = `// '#fff'
      /* 'red' */
      const a = 'Red Hat certification, gold level';`;

    expect(find('a.ts', source)).toEqual([]);
  });
});

// Criterion 1: the check fails when a color or font is added to the styles,
// templates or code of the app.
describe('findLooseStyles with styles written inside code and bindings', () => {
  it('reports a color name in the inline styles of a component', () => {
    const source = '@Component({ styles: `:host { color: red; }` })';

    expect(find('a.component.ts', source)).not.toEqual([]);
  });

  it('reports a color name given to ngStyle', () => {
    const source = `<p [ngStyle]="{ color: 'red' }"></p>`;

    expect(find('a.component.html', source)).not.toEqual([]);
  });

  it('reports a font family set from code', () => {
    const source = `el.style.fontFamily = 'Arial';`;

    expect(find('a.ts', source)).not.toEqual([]);
  });
});

describe('CSS variables', () => {
  it('reports a variable that nothing defines, also with a fallback', () => {
    const source = 'a { color: var(--nope); margin: var( --gone, 1px ); }';

    expect(find('a.css', source)).toEqual([
      'unknown variable --nope',
      'unknown variable --gone',
    ]);
  });

  it('lists variables declared in CSS, bound in a template or set from code', () => {
    const source = `:root { --a: 1px; }
      <p [style.--b]="x"></p>
      el.style.setProperty('--c', y);
      b { width: var(--d); }`;

    expect(listDefinedVariables(source)).toEqual(['--a', '--b', '--c']);
  });
});
