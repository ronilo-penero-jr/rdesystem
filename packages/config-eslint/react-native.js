import reactNative from "eslint-plugin-react-native";
import reactConfig from "./react.js";

export default [
  ...reactConfig,
  {
    plugins: { "react-native": reactNative },
    languageOptions: {
      globals: { ...reactNative.environments?.["react-native"]?.globals },
    },
  },
];
