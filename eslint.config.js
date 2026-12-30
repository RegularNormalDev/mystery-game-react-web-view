// The lint rules of the client and the engine, for TypeScript and React. They
// are written here again because this app imports no file of client-demo/.
import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import jsdoc from "eslint-plugin-jsdoc";
import reactHooks from "eslint-plugin-react-hooks";
import sonarjs from "eslint-plugin-sonarjs";
import globals from "globals";
import tseslint from "typescript-eslint";

const TYPESCRIPT_FILES = ["**/*.{ts,tsx}"];
const SOURCE_FILES = ["{src,app}/**/*.{ts,tsx}"];
const TEST_FILES = ["test/**/*.ts", "playwright.config.ts"];
/** What runs in Node; the rest runs in a browser. */
const NODE_FILES = ["test/**/*.ts", "*.{js,ts}"];

/** The two doors of the client; everything else of it, and the engine, is closed. */
const CLOSED_IMPORTS =
  "^mystery-game-engine|client-demo/|^mystery-game-client(?!/(core|texts)$)";
const SESSION = "The session holds every hidden set: never read it.";

export default [
  {
    ignores: [
      "client-demo/",
      "**/node_modules/",
      "dist/",
      "test-results/",
      "playwright-report/",
      "results/",
    ],
  },
  js.configs.recommended,
  sonarjs.configs.recommended,
  {
    languageOptions: { ecmaVersion: 2024 },
    rules: {
      eqeqeq: "error",
      "no-var": "error",
      "prefer-const": "error",
      "no-console": "error",
      "max-lines": [
        "error",
        { max: 500, skipBlankLines: true, skipComments: true },
      ],
    },
  },
  ...tseslint.configs.strict.map((config) => ({
    ...config,
    files: TYPESCRIPT_FILES,
  })),
  {
    files: TYPESCRIPT_FILES,
    plugins: { jsdoc },
    rules: {
      // Any cast but `as const` needs a disable line that says why it is safe.
      "@typescript-eslint/consistent-type-assertions": [
        "error",
        { assertionStyle: "never" },
      ],
      "@typescript-eslint/consistent-type-definitions": ["error", "type"],
      "@typescript-eslint/consistent-type-imports": "error",
      "@typescript-eslint/explicit-module-boundary-types": "error",
      "jsdoc/no-types": "error",
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              regex: CLOSED_IMPORTS,
              message:
                "Import only mystery-game-client/core and mystery-game-client/texts.",
            },
          ],
        },
      ],
      "no-restricted-syntax": [
        "error",
        {
          selector: "MemberExpression[property.name='session']",
          message: SESSION,
        },
        {
          selector: "ObjectPattern > Property[key.name='session']",
          message: SESSION,
        },
      ],
    },
  },
  {
    files: SOURCE_FILES,
    languageOptions: { globals: globals.browser },
    plugins: { jsdoc },
    rules: {
      "max-lines-per-function": [
        "error",
        { max: 20, skipBlankLines: true, skipComments: true },
      ],
      "max-depth": ["error", 2],
      complexity: ["error", 6],
      "sonarjs/cognitive-complexity": ["error", 10],
      "jsdoc/require-jsdoc": [
        "error",
        { publicOnly: true, require: { FunctionDeclaration: true } },
      ],
      "jsdoc/check-param-names": ["error", { disableMissingParamChecks: true }],
      "jsdoc/check-tag-names": "error",
    },
  },
  { ...reactHooks.configs.flat.recommended, files: SOURCE_FILES },
  {
    // Markup takes more lines than logic.
    files: ["{src,app}/**/*.tsx"],
    rules: { "max-lines-per-function": ["error", { max: 50 }] },
  },
  { files: NODE_FILES, languageOptions: { globals: globals.node } },
  {
    files: TEST_FILES,
    rules: {
      "sonarjs/no-nested-functions": "off",
      "sonarjs/assertions-in-tests": "off",
    },
  },
  prettier,
];
