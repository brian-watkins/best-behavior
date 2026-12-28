import { defineConfig } from "oxlint"

export default defineConfig({
  plugins: ["import"],
  jsPlugins: ["oxlint-plugin-complexity"],
  overrides: [{ files: ["test/fixtures/**"], rules: { "no-unused-vars": "off" } }],
  rules: {
    "no-unused-vars": [
      "error",
      {
        argsIgnorePattern: "^_+$",
        varsIgnorePattern: "^_+$",
        caughtErrorsIgnorePattern: "^_+$",
        destructuredArrayIgnorePattern: "^_+$",
      },
    ],
    "no-fallthrough": "error",
    "import/no-cycle": "error",
    "complexity/complexity": [
      "error",
      {
        cyclomatic: 15,
        cognitive: 8,
      },
    ],
  },
})
