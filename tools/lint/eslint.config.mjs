// ESLint for the website, the Workers, the 3D models and the analysis scripts: rules that find bugs, none about style.
//   cd tools/lint; npm ci; npm run lint      from the repo's root: npm --prefix tools/lint run lint
// Not covered: the one-off scripts and templates in model-library/*/refs/, scripts written inside HTML pages, and the films in brag-output/ (HyperFrames has its own linter there).
import js from "@eslint/js";
import globals from "globals";

const classic = ["planner/app.js", "planner/config.js", "lines.js"];   // loaded with a plain <script>, so they share one scope

export default [
  { ignores: ["brag-output/", "**/vendor/", "**/node_modules/", "**/private/", "**/.wrangler/", "**/*.min.js", "**/*.part.js", "model-library/*/refs/", "newsletter/", ".claude/"] },
  js.configs.recommended,
  {
    files: ["**/*.js", "**/*.mjs"],
    languageOptions: { ecmaVersion: "latest", sourceType: "module", globals: { ...globals.browser } },
    rules: {
      "no-unused-vars": ["error", { args: "none", caughtErrors: "none", ignoreRestSiblings: true }],
      "no-empty": ["error", { allowEmptyCatch: true }],
      // style, not bugs
      "no-useless-escape": "off", "no-sparse-arrays": "off", "no-irregular-whitespace": "off", "preserve-caught-error": "off",
    },
  },
  { files: classic, languageOptions: { sourceType: "script" } },
  { files: ["planner/app.js"], languageOptions: { globals: { L: "readonly", turf: "readonly", bootstrap: "readonly" } } },
  { files: ["lines.js"], rules: { "no-unused-vars": "off" } },                // its datasets are read by flythrough/index.html
  { files: ["cabride/app.js"], languageOptions: { globals: { maplibregl: "readonly" } } },
  { files: ["worker/**", "media-worker/**"], languageOptions: { globals: { ...globals.worker, ...globals.serviceworker, HTMLRewriter: "readonly" } } },
  { files: ["**/*.mjs", "analysis/**/*.js"], languageOptions: { globals: { ...globals.node } } },
  { files: ["analysis/build_*.js"], languageOptions: { sourceType: "commonjs" } },
];
