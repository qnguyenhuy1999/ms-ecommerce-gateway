import globals from "globals";
import ts from "typescript-eslint";

import js from "@eslint/js";

export default [
  // Base configuration for all files
  js.configs.recommended,

  // Configuration for JavaScript files (including this config file)
  {
    files: ["**/*.{js,mjs,cjs}"],
    languageOptions: {
      globals: globals.node,
    },
    rules: {
      "@typescript-eslint/no-require-imports": "off",
    },
  },

  // Apply type-checked rules only to TypeScript files
  ...[...ts.configs.recommended, ...ts.configs.recommendedTypeChecked].map((config) => ({
    ...config,
    languageOptions: {
      ...config.languageOptions,
      globals: globals.node,
      parser: ts.parser,
      parserOptions: {
        project: "./tsconfig.json",
        tsconfigRootDir: import.meta.dirname,
      },
    },
    files: ["**/*.ts"],
    rules: {
      ...config.rules,
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          caughtErrors: "none",
        },
      ],
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unsafe-assignment": "off",
      "@typescript-eslint/no-floating-promises": "off",
      "@typescript-eslint/no-unsafe-call": "off",
      "@typescript-eslint/no-unsafe-member-access": "off",
      "@typescript-eslint/no-unsafe-return": "off",
      "@typescript-eslint/no-misused-promises": "off",
    },
  })),

  // Global ignores
  { ignores: ["dist/", "build/", "node_modules/"] },
];
