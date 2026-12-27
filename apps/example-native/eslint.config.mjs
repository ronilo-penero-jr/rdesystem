import reactNative from "@rde/config-eslint/react-native";

export default [
  ...reactNative,
  {
    files: ["*.js"],
    rules: {
      "@typescript-eslint/no-require-imports": "off",
    },
  },
];
