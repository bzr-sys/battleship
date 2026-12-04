import js from "@eslint/js";
import { includeIgnoreFile } from "@eslint/compat";
import { defineConfigWithVueTs, vueTsConfigs } from "@vue/eslint-config-typescript";
import skipFormatting from "@vue/eslint-config-prettier/skip-formatting";
import pluginVue from "eslint-plugin-vue";

export default defineConfigWithVueTs(
  includeIgnoreFile(`${import.meta.dirname}/.gitignore`),
  pluginVue.configs["flat/essential"],
  js.configs.recommended,
  vueTsConfigs.base,
  vueTsConfigs.eslintRecommended,
  {
    files: ["**/*.{ts,mts,tsx,vue}"],
    rules: {
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": "warn",
      "@typescript-eslint/no-explicit-any": "error",
    },
  },
  skipFormatting,
);
