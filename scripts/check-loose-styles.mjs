// Part of `npm run check-code`: fails on a color or font written outside the
// token file, and on a CSS variable that nothing defines.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";
import { loadTypeScript } from "./load-typescript.mjs";
import { buildTokenCss } from "./token-css.mjs";

const { findLooseStyles, listDefinedVariables } = loadTypeScript(
  "src/app/core/utils/find-loose-styles/find-loose-styles.ts",
);

const appFiles = readdirSync("src/app", { recursive: true })
  .filter((file) => /\.(ts|html|css)$/.test(file) && !file.endsWith(".spec.ts"))
  .map((file) => join("src/app", file));
const files = ["src/styles.css", "src/index.html", ...appFiles];
const sources = files.map((file) => [file, readFileSync(file, "utf8")]);

const variables = new Set(
  [buildTokenCss(), ...sources.map(([, source]) => source)].flatMap(
    listDefinedVariables,
  ),
);
const findings = sources.flatMap(([file, source]) =>
  findLooseStyles(file, source, variables).map((found) => `${file}: ${found}`),
);

if (findings.length > 0) {
  console.error(
    `Colors and fonts come from src/styles/tokens.ts:\n${findings.join("\n")}`,
  );
  process.exit(1);
}
