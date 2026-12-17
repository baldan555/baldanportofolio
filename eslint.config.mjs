import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Python training workspace (venv, raw data)
    "ml/**",
    "public/mediapipe/**",
    // the landing-page collection: finished static builds (minified bundles), linted in their own projects
    "public/landing/**",
  ]),
]);

export default eslintConfig;
