import { defineMain } from "@storybook/react-vite/node";

export default defineMain({
  framework: "@storybook/react-vite",
  stories: ["../src/**/*.stories.tsx"],
  // Storybook 9+ folded controls/actions/viewport/backgrounds/docs into core;
  // @storybook/addon-essentials is 8.x-only and conflicts with storybook@11.
  addons: [],
});
