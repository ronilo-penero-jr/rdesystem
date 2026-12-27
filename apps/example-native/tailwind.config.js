const rdePreset = require("@rde/config-tailwind");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.tsx",
    "../../packages/ui-native/src/**/*.{ts,tsx}",
    "../../packages/core/src/**/*.{ts,tsx}",
  ],
  // nativewind/preset must come first: it configures NativeWind's own
  // Tailwind extensions (its CSS variable / platform-selector plugins).
  // @rde/config-tailwind layers our token-driven theme.extend on top.
  presets: [require("nativewind/preset"), rdePreset],
  theme: {
    extend: {},
  },
  plugins: [],
};
