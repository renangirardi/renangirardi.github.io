// Runs on a finished build: fails on a page address without its files, or with a
// file that has the wrong base path or language.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";
import {
  loadPageAddresses,
  requirePageLanguage,
} from "./load-page-addresses.mjs";
import { loadTypeScript } from "./load-typescript.mjs";

const OUTPUT = "dist/angular-site/browser";

const { findPageFileProblems } = loadTypeScript(
  "src/app/core/utils/find-page-file-problems/find-page-file-problems.ts",
  requirePageLanguage(),
);
const { addresses } = loadPageAddresses();

const problems = findPageFileProblems(addresses, (file) => {
  const path = join(OUTPUT, file);
  return existsSync(path) ? readFileSync(path, "utf8") : undefined;
});
if (problems.length > 0) {
  console.error(`Page files of ${OUTPUT}:\n${problems.join("\n")}`);
  process.exit(1);
}
console.log(`Page files checked for / and: ${addresses.join(", ")}`);
