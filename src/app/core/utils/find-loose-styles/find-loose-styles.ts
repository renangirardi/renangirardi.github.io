// Finds colors and font families written by hand instead of taken from the
// token file. It reads text, so it looks only where a value can reach the page:
// CSS declarations, style attributes of templates and string literals of code.

// One string on purpose: a single name in quotes would be a finding itself.
const NAMED_COLORS = new Set(
  `aliceblue antiquewhite aqua aquamarine azure beige bisque black
  blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate
  coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod
  darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange
  darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray
  darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey
  dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite
  gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo
  ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue
  lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey
  lightpink lightsalmon lightseagreen lightskyblue lightslategray
  lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon
  mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen
  mediumslateblue mediumspringgreen mediumturquoise mediumvioletred
  midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive
  olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise
  palevioletred papayawhip peachpuff peru pink plum powderblue purple
  rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen
  seashell sienna silver skyblue slateblue slategray slategrey snow springgreen
  steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke
  yellow yellowgreen`.split(/\s+/),
);

const COLOR_VALUE =
  /#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3,4})(?![\w-])|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(/gi;
const ALLOWED_FONT =
  /^\s*(?:var\(--font-family\)|inherit|(["'])Material Symbols Outlined\1)\s*(?:!important\s*)?$/;
// A font given to a property: \`el.style.fontFamily = 'x'\`, \`{ fontFamily: 'x' }\`.
const SET_FONT =
  /(?:font-?family['"]?\s*[=:,]|style\.font\s*=)\s*(["'`])((?:(?!\1).)*)\1/gi;
// A string that is a CSS value: it starts with lengths, or it calls a function.
const CSS_VALUE =
  /^\s*(?:inset\s+)?(?:-?[\d.]+(?:px|rem|em)?\s+){0,3}-?[\d.]+(?:px|rem|em)\s|(?:gradient|shadow)\(/;
const STYLE_ATTRIBUTE =
  /(?:\s|\[)(?:ngStyle|style(?:\.[\w-]+)*|(?:attr\.)?(?:fill|stroke|color|stop-color|bgcolor|font-family|face))\]?\s*=\s*"([^"]*)"/g;

function colorsInValue(value: string): string[] {
  const plain = value.replace(/url\([^)]*\)|--[\w-]+/g, ' ');
  const names = plain.match(/(?<![\w-])[a-z]+(?![\w-])/gi) ?? [];
  return [
    ...(plain.match(COLOR_VALUE) ?? []),
    ...names.filter((name) => NAMED_COLORS.has(name.toLowerCase())),
  ];
}

function findSetFonts(source: string): string[] {
  return [...source.matchAll(SET_FONT)]
    .filter(([, , value]) => !ALLOWED_FONT.test(value))
    .map(([, , value]) => `font ${value}`);
}

function findInCss(source: string): string[] {
  const css = source.replace(/\/\*[\s\S]*?\*\//g, ' ');
  const declarations = css.matchAll(/([\w-]+)\s*:\s*([^;{}]+)(?=[;}])/g);
  return [...declarations].flatMap(([, property, value]) => {
    const isFont = property === 'font-family' || property === 'font';
    return [
      ...colorsInValue(value),
      ...(isFont && !ALLOWED_FONT.test(value) ? [`font ${value.trim()}`] : []),
    ];
  });
}

function findInHtml(source: string): string[] {
  const html = source.replace(/<!--[\s\S]*?-->/g, ' ');
  const styleBlocks = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)];
  const attributes = [...html.matchAll(STYLE_ATTRIBUTE)].map(
    ([whole, value]) =>
      /font-?family|face/i.test(whole.split('=')[0])
        ? [`font ${value}`]
        : [
            ...colorsInValue(value.replace(/(?<![\w-])[\w-]+\s*:/g, ' ')),
            ...findSetFonts(value),
          ],
  );
  const fonts = [...html.matchAll(/family=([^:&"]+)/g)]
    .filter(([, family]) => !family.startsWith('Material+Symbols'))
    .map(([, family]) => `font ${family}`);
  return [
    ...styleBlocks.flatMap(([, css]) => findInCss(css)),
    ...attributes.flat(),
    ...fonts,
  ];
}

function findInString(text: string): string[] {
  // Braces mean a style sheet, such as the inline \`styles\` of a component.
  if (/\{[\s\S]*:[\s\S]*\}/.test(text)) {
    const inCss = findInCss(text);
    if (inCss.length > 0) return inCss;
  }
  const isColorName = NAMED_COLORS.has(text.trim().toLowerCase());
  return [
    ...(CSS_VALUE.test(text)
      ? colorsInValue(text)
      : [...(text.match(COLOR_VALUE) ?? []), ...(isColorName ? [text] : [])]),
    ...(/font-?family\s*:/i.test(text) ? [`font in ${text}`] : []),
  ];
}

function findInCode(source: string): string[] {
  const strings: string[] = [];
  const code = source.replace(
    /\/\/.*|\/\*[\s\S]*?\*\/|'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`/g,
    (token) => {
      if (token.startsWith('/')) return ' ';
      strings.push(token.slice(1, -1));
      return token;
    },
  );
  return [...strings.flatMap(findInString), ...findSetFonts(code)];
}

export function listDefinedVariables(source: string): string[] {
  const defined = source.matchAll(
    /(?:(?<![\w(-])|\[style\.)(--[\w-]+)(?:\]\s*=|\s*:)|setProperty\(\s*['"](--[\w-]+)/g,
  );
  return [...defined].map((match) => match[1] ?? match[2]);
}

export function findLooseStyles(
  fileName: string,
  source: string,
  variables: ReadonlySet<string>,
): string[] {
  const find = fileName.endsWith('.css')
    ? findInCss
    : fileName.endsWith('.html')
      ? findInHtml
      : findInCode;
  const unknown = [...source.matchAll(/var\(\s*(?:\/\*.*?\*\/\s*)?(--[\w-]+)/g)]
    .filter(([, name]) => !variables.has(name))
    .map(([, name]) => `unknown variable ${name}`);
  return [...find(source), ...unknown];
}
