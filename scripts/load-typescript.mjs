// Runs a TypeScript source file from a build script, without compiling the app.
import { readFileSync } from "node:fs";
import ts from "typescript";

export function loadTypeScript(file, requireModule = refuseImport) {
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

export function refuseImport(name) {
  throw new Error(`Build script: cannot load the import "${name}".`);
}
