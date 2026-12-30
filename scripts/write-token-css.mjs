// Runs before `ng serve`, `ng build` and `ng test` (the `pre` npm scripts).
import { writeFileSync } from "node:fs";
import { buildTokenCss } from "./token-css.mjs";

writeFileSync("src/styles/tokens.css", buildTokenCss());
