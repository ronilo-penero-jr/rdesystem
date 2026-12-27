import "./global.css";
import * as React from "react";
import { SafeAreaView, Text, View } from "react-native";
import { vars } from "nativewind";
import { Button, SearchBar } from "@rde/ui-native";
import { themeVars } from "@rde/tokens/vars";
import type { ThemeId } from "@rde/tokens/theme";

const THEME_IDS: ThemeId[] = [
  "default-light-comfortable",
  "default-light-compact",
  "default-dark-comfortable",
  "default-dark-compact",
];

export default function App() {
  const [themeIndex, setThemeIndex] = React.useState(0);
  const themeId = THEME_IDS[themeIndex % THEME_IDS.length]!;

  return (
    // vars() injects this theme's flat `--color-...`/`--button-...` map as
    // NativeWind CSS variables - the same mechanism @rde/config-tailwind's
    // var(--...) references resolve against on web via the CSS cascade.
    <View style={vars(themeVars[themeId])} className="flex-1">
      <SafeAreaView className="flex-1 items-center justify-center gap-inset-md bg-canvas">
        <Text className="text-foreground text-btn-lg">{themeId}</Text>
        <SearchBar
          placeholder="Search..."
          onSearch={(value) => console.log("search:", value)}
          style={{ width: 280 }}
        />
        <View className="flex-row gap-inset-sm">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
        </View>
        <View className="flex-row gap-inset-sm">
          <Button variant="destructive">Destructive</Button>
          <Button variant="ghost">Ghost</Button>
        </View>
        <Button onPress={() => setThemeIndex((i) => i + 1)} variant="secondary" size="sm">
          Next theme
        </Button>
      </SafeAreaView>
    </View>
  );
}
