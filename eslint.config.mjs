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
  ]),
  {
    rules: {
      /* Le site est rédigé en français : l'apostrophe est partout.
         Les échapper une par une rendrait les textes illisibles
         dans le code, pour un gain nul — React les rend très bien. */
      "react/no-unescaped-entities": "off",
    },
  },
]);

export default eslintConfig;
