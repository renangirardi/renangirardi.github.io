import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import css from "@eslint/css";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.browser },
  },
  tseslint.configs.recommended,
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    rules: {
      "max-lines": [
        "error",
        { max: 300, skipBlankLines: true, skipComments: true },
      ],
      "max-lines-per-function": [
        "error",
        { max: 50, skipBlankLines: true, skipComments: true },
      ],
    },
  },
  {
    files: ["**/*.spec.ts"],
    rules: { "max-lines-per-function": "off" },
  },
  {
    files: ["**/*.css"],
    plugins: { css },
    language: "css/css",
    extends: ["css/recommended"],
    rules: {
      // The variables come from the token file, which this rule cannot see;
      // scripts/check-loose-styles.mjs rejects an unknown one.
      "css/no-invalid-properties": ["error", { allowUnknownVariables: true }],
    },
  },
  globalIgnores([
    "dist/*",
    "node_modules/*",
    ".vscode/*",
    ".angular/*",
    "karma.conf.js",
    "coverage/*",
    "src/styles/tokens.css",
  ]),
]);
