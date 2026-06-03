import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import unusedImports from "eslint-plugin-unused-imports";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["dist", "supabase/functions/**"] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
      "unused-imports": unusedImports,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
      // Auto-removable unused imports (the typescript-eslint rule below catches the rest).
      "unused-imports/no-unused-imports": "warn",
      // Unused vars: warn (not error) — underscore-prefixed args/vars are allowed
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_", caughtErrorsIgnorePattern: "^_" },
      ],
      // Discourage `any` — surfaces as a warning so the build still passes
      "@typescript-eslint/no-explicit-any": "warn",
      // Catch leftover console statements (production builds strip them, but keep source clean)
      "no-console": ["warn", { allow: ["warn", "error"] }],
      // Common footguns
      "no-debugger": "error",
      "@typescript-eslint/no-empty-object-type": "warn",
      "@typescript-eslint/ban-ts-comment": "warn",
      "prefer-const": "warn",
      "eqeqeq": ["warn", "smart"],
    },
  },
);
