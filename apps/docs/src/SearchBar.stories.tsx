import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SearchBar } from "@rde/ui";

const meta: Meta<typeof SearchBar> = {
  title: "Components/SearchBar",
  component: SearchBar,
  parameters: {
    docs: {
      description: {
        component:
          "No debounce: a search only ever runs when the user submits - pressing Enter in the field, or clicking the search button, which is always shown.",
      },
    },
  },
  args: {
    placeholder: "Search...",
  },
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    onSearch: { action: "search" },
  },
};
export default meta;

type Story = StoryObj<typeof SearchBar>;

export const Default: Story = {};

function WithLastQueryExample(args: React.ComponentProps<typeof SearchBar>) {
  const [lastQuery, setLastQuery] = React.useState("");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, width: 320 }}>
      <SearchBar {...args} onSearch={setLastQuery} />
      <span style={{ fontSize: 13, color: "var(--color-text-muted)" }}>
        Last search: {lastQuery || "(none yet)"}
      </span>
    </div>
  );
}

export const WithLastQuery: Story = {
  render: (args) => <WithLastQueryExample {...args} />,
};

export const AllSizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 320 }}>
      <SearchBar {...args} size="sm" />
      <SearchBar {...args} size="md" />
      <SearchBar {...args} size="lg" />
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
};
