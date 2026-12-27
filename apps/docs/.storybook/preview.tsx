import * as React from "react";
import type { Preview } from "@storybook/react-vite";
import type { ThemeId } from "@rde/tokens/theme";
import "../src/global.css";

const THEME_IDS: ThemeId[] = [
  "default-light-comfortable",
  "default-light-compact",
  "default-dark-comfortable",
  "default-dark-compact",
];

const preview: Preview = {
  parameters: {
    layout: "centered",
    backgrounds: { disable: true },
  },
  globalTypes: {
    theme: {
      name: "Theme",
      description: "brand-mode-density token combination",
      defaultValue: "default-light-comfortable",
      toolbar: {
        icon: "paintbrush",
        items: THEME_IDS,
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme as ThemeId;
      return (
        <div data-theme={theme} className="bg-canvas p-inset-lg min-h-24">
          <Story />
        </div>
      );
    },
  ],
};

export default preview;
