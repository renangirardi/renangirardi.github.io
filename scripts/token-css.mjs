// The CSS that carries the token file to the styles.
import { loadTypeScript } from "./load-typescript.mjs";

const { colors, spacing, typography, radius, sizing } = loadTypeScript(
  "src/styles/tokens.ts",
);

function kebab(name) {
  return name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
}

function variables(prefix, values, unit = "") {
  return Object.entries(values).map(
    ([name, value]) => `  --${prefix}-${kebab(name)}: ${value}${unit};`,
  );
}

function fontFace({ url, unicodeRange }) {
  return `@font-face {
  font-family: "${typography.fontName}";
  font-style: normal;
  font-display: swap;
  font-weight: ${typography.fontWeights};
  src: url("${url}") format("woff2");
  unicode-range: ${unicodeRange};
}`;
}

export function buildTokenCss() {
  const sizes = Object.entries(typography.scale);
  const root = [
    ...variables("color", colors),
    ...variables("space", spacing, "px"),
    `  --font-family: ${typography.fontFamily};`,
    ...variables("font-weight", typography.weight),
    ...sizes.flatMap(([name, [size, line]]) => [
      `  --font-size-${name}: ${size}px;`,
      `  --line-height-${name}: ${line}px;`,
    ]),
    `  --letter-spacing-heading: ${typography.headingSpacing};`,
    ...variables("radius", radius, "px"),
    ...variables("size", sizing, "px"),
  ];
  return [
    "/* Written from src/styles/tokens.ts. Do not edit: change the tokens. */",
    `:root {\n${root.join("\n")}\n}`,
    ...typography.fontFiles.map(fontFace),
    "",
  ].join("\n");
}
