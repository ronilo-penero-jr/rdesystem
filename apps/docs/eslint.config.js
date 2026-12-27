import react from "@rde/config-eslint/react";

export default [
  ...react,
  {
    files: ["*.cjs"],
    rules: {
      "@typescript-eslint/no-require-imports": "off",
    },
  },
];
