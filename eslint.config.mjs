import js from "@eslint/js";
import globals from "globals";
import eslintPluginAstro from "eslint-plugin-astro";

export default [
  js.configs.recommended,
  ...eslintPluginAstro.configs.recommended,
  {
    files: ["public/**/*.js"],
    languageOptions: {
      globals: globals.browser,
    },
  },
  {
    files: ["*.config.mjs", "src/**/*.js", "scripts/**/*.js", "data/**/*.js"],
    languageOptions: {
      globals: globals.node,
    },
  },
  {
    ignores: [".astro/**", "dist/**", ".vercel/**", ".netlify/**"],
  },
];
