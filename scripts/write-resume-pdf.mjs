// Writes the résumé PDF of each language to `public/assets/resume/`. Runs before
// `ng serve`, `ng build` and `ng test` (the `pre` npm scripts). Everything is
// drawn and checked first, so that a failed check writes neither file.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";
import { drawResume } from "./draw-resume.mjs";
import { loadResumeContent } from "./load-resume-content.mjs";
import { listMissingGlyphs } from "./resume-pdf-pen.mjs";

const OUTPUT = "public/assets/resume";
const PAGES = 2;

const { contents, fileNameOf, listEmailAddresses, listStrings } =
  loadResumeContent();

function fail(problem) {
  console.error(`Résumé PDF: ${problem} No file was written.`);
  process.exit(1);
}

const files = [];
for (const content of contents) {
  const file = fileNameOf(content.language);
  const addresses = listEmailAddresses(content);
  if (addresses.length > 0) {
    const quoted = addresses.map((text) => `"${text}"`);
    fail(`${file} has an e-mail address in: ${quoted.join(", ")}.`);
  }
  const missing = listMissingGlyphs(content, listStrings(content));
  if (missing.length > 0) {
    const named = missing.map((character) => {
      const code = character.codePointAt(0).toString(16).toUpperCase();
      return `"${character}" (U+${code.padStart(4, "0")})`;
    });
    fail(`${file}: the font has no glyph for ${named.join(", ")}.`);
  }
  const { bytes, pages } = await drawResume(content);
  if (pages !== PAGES) {
    fail(`${file} has ${pages} pages, not ${PAGES}.`);
  }
  files.push([join(OUTPUT, file), bytes]);
}

mkdirSync(OUTPUT, { recursive: true });
for (const [path, bytes] of files) {
  // On Windows, a file open in a PDF reader may refuse to be written, so one
  // that would not change is left alone.
  try {
    if (existsSync(path) && readFileSync(path).equals(bytes)) continue;
    writeFileSync(path, bytes);
  } catch (error) {
    console.error(
      `Résumé PDF: could not write ${path} (${error.code}). Close it if it is open, and run again.`,
    );
    process.exit(1);
  }
}
console.log(`Résumé PDF ready: ${files.map(([path]) => path).join(", ")}`);
