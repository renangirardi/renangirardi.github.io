// A static host only answers 200 for files that exist, so each page address
// gets a copy of the application shell, in its language. Runs after `ng build`.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { loadPageAddresses, pageLanguage } from "./load-page-addresses.mjs";

const OUTPUT = "dist/angular-site/browser";

const { addresses, missing } = loadPageAddresses();
if (missing.length > 0) {
  throw new Error(`Page files: no page for ${missing.join(", ")}`);
}

const shell = readFileSync(join(OUTPUT, "index.html"), "utf8");

function shellFor(address) {
  const language = pageLanguage.languageOfAddress(address);
  const tag = /(<html\b[^>]*?\slang=")en(")/;
  if (!tag.test(shell)) {
    throw new Error('Page files: index.html has no <html lang="en">.');
  }
  return shell.replace(tag, `$1${language}$2`);
}

// What the host answers, with status 404, at an address with no file.
writeFileSync(join(OUTPUT, "404.html"), shell);

for (const address of addresses) {
  const page = shellFor(address);
  mkdirSync(join(OUTPUT, address), { recursive: true });
  writeFileSync(join(OUTPUT, `${address}.html`), page);
  writeFileSync(join(OUTPUT, address, "index.html"), page);
}
console.log(`Page files written for: ${addresses.join(", ")}`);
