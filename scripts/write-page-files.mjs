// A static host only answers 200 for files that exist, so each page address
// gets a copy of the application shell, in its language. Runs after `ng build`.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";

const OUTPUT = "dist/angular-site/browser";

function loadTypeScript(file, requireModule = refuseImport) {
  const { outputText } = ts.transpileModule(readFileSync(file, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  });
  const exports = {};
  new Function("exports", "require", outputText)(exports, requireModule);
  return exports;
}

function refuseImport(name) {
  throw new Error(`Page files: cannot load the import "${name}".`);
}

const pageLanguage = loadTypeScript(
  "src/app/core/utils/page-language/page-language.ts",
);

// For the files that need the real rule of languages, and nothing else.
function requirePageLanguage(otherwise) {
  return (name) =>
    name.endsWith("/page-language") ? pageLanguage : otherwise(name);
}

const { listPageAddresses, listMissingAddresses } = loadTypeScript(
  "src/app/core/utils/list-page-addresses/list-page-addresses.ts",
  requirePageLanguage(refuseImport),
);
const { PORTFOLIO } = loadTypeScript("src/app/core/content/portfolio.ts");
// Other imports are stubbed, so their values are undefined. The listing needs
// only each path and which keys a route has.
const { routes } = loadTypeScript(
  "src/app/app.routes.ts",
  requirePageLanguage(() => ({})),
);
const projectRoutes = PORTFOLIO.map((project) => project.route);

const missing = listMissingAddresses(routes, projectRoutes);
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

const addresses = listPageAddresses(routes, projectRoutes);
for (const address of addresses) {
  const page = shellFor(address);
  mkdirSync(join(OUTPUT, address), { recursive: true });
  writeFileSync(join(OUTPUT, `${address}.html`), page);
  writeFileSync(join(OUTPUT, address, "index.html"), page);
}
console.log(`Page files written for: ${addresses.join(", ")}`);
