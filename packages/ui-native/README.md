# @rde/ui-native

React Native components styled with [NativeWind](https://www.nativewind.dev/) (Tailwind
for RN). Variant logic is shared with `@rde/ui` (web) via `@rde/core`'s
`buttonVariants` - both render layers apply the *same* class strings, each to
its own native element (`Pressable`/`Text` here, `<button>` on web).

## Why this package ships TypeScript source, not a build

NativeWind's `className` support is a **JSX transform**: Metro/babel rewrites
`<Pressable className="...">` into a styled element at bundle time, in
whichever app is doing the bundling. If this package pre-compiled its JSX away
before publishing (the usual `react-native-builder-bob` flow), the consuming
app's Metro would receive plain `React.createElement(...)` calls with no JSX
left to transform, and NativeWind would never see the `className` prop.

So for now, `main` points straight at `src/index.ts` and every consuming app's
Metro bundles it from source, same as any of its own files. This only works
within this workspace (Metro resolves pnpm's symlinked `node_modules/@rde/*`
packages and transforms them like local code). If `@rde/ui-native` is ever
published for consumption *outside* this monorepo, revisit the build step -
either ship untranspiled `.tsx`, or confirm bob's output preserves JSX.

## Theming at runtime

Web switches theme via a `[data-theme="..."]` attribute and the CSS cascade
(see `@rde/tokens`'s generated `tokens.css`). React Native has no cascade, so
the app instead injects the current theme's CSS variables with NativeWind's
`vars()` at the root, using the flat map `@rde/tokens/vars` generates from the
exact same token build (see `apps/example-native/App.tsx`):

```tsx
import { vars } from "nativewind";
import { themeVars } from "@rde/tokens/vars";

<View style={vars(themeVars["default-light-comfortable"])}>
  <Button>Press me</Button>
</View>;
```

Every `var(--color-action-primary-bg)` reference baked into the Tailwind
preset (`@rde/config-tailwind`) then resolves against that injected map,
exactly as it would resolve against the cascade on web.
