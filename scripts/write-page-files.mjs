// A static host only answers 200 for files that exist, so each page address
// gets a copy of the application shell. Runs after `ng build`.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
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

const { listPageAddresses } = loadTypeScript(
  "src/app/core/utils/list-page-addresses/list-page-addresses.ts",
);
const { PORTFOLIO } = loadTypeScript("src/app/core/content/portfolio.ts");
// Imports are stubbed, so imported values are undefined. The listing needs
// only each path and whether a route has a children or loadChildren key.
const { routes } = loadTypeScript("src/app/app.routes.ts", () => ({}));

const addresses = listPageAddresses(
  routes,
  PORTFOLIO.map((project) => project.route),
);

const shell = join(OUTPUT, "index.html");
for (const address of addresses) {
  mkdirSync(join(OUTPUT, address), { recursive: true });
  copyFileSync(shell, join(OUTPUT, `${address}.html`));
  copyFileSync(shell, join(OUTPUT, address, "index.html"));
}
console.log(`Page files written for: ${addresses.join(", ")}`);
