# rdesystem

A cross-platform design system: shared design tokens, a React web component
library, and a React Native component library, built so the same visual
language can be reused across promotional sites, SaaS apps, ERPs, and mobile
apps without copy-pasting components between repos.

## Layout

```
apps/
  docs/            Storybook - the web component catalogue, themeable via the toolbar
  example-native/  Minimal Expo app proving @rde/ui-native end to end
packages/
  tokens/          Source of truth: primitive -> semantic design tokens (Style Dictionary)
  core/            Framework-agnostic shared logic: cva variant definitions, cn() helper
  ui/              React (web) components - Tailwind CSS, Radix UI primitives
  ui-native/       React Native components - NativeWind (Tailwind for RN)
  config-tailwind/ Shared Tailwind preset: every value is var(--token), never a literal
  config-typescript/ Shared tsconfig bases
  config-eslint/   Shared ESLint flat configs (base / react / react-native)
```

## Why it's built this way

**Tokens are tiered, not flat.** `packages/tokens/src/primitive` holds raw
scales (`color.blue.500`, `space.4`) with no meaning. `src/semantic` composes
those into `color.bg.surface`, `color.action.primary.bg`, `button.md.height`,
etc. - and components only ever reference semantic names. The build produces
every `brand x mode (light/dark) x density (comfortable/compact)` combination
(`pnpm tokens:build`), so adding a second brand or a compact ERP density later
is a new token file, not a component rewrite.

**Theming is a runtime switch, not a rebuild.** `@rde/config-tailwind`'s
preset maps every Tailwind theme value to `var(--color-action-primary-bg)` -
never a literal. On web, switching theme is a `[data-theme="..."]` attribute
change (see `apps/docs/.storybook/preview.tsx`); the CSS cascade updates what
each variable resolves to. React Native has no cascade, so
`apps/example-native/App.tsx` injects the same flat variable map with
NativeWind's `vars()`, sourced from `@rde/tokens/vars` - generated from the
exact same Style Dictionary run as the CSS, so the two can't drift apart.

**Variant logic is shared; styled components are not.** `@rde/core`'s
`buttonVariants` (a `class-variance-authority` definition) is imported by both
`@rde/ui`'s `<Button>` (renders a web `<button>`) and `@rde/ui-native`'s
`<Button>` (renders `Pressable`/`Text`). Both apply the *same* class strings;
each platform supplies its own primitive element and its own Tailwind/
NativeWind runtime. This is the one component built end-to-end as a vertical
slice before anything else was scaffolded - token -> Tailwind preset -> cva ->
web component -> native component -> Storybook -> Expo app - specifically to
prove this chain works before more components are added on top of it.

## Pinned versions and why

Every dependency below was checked against the live npm registry while
scaffolding (Dec 2026), not assumed from training data - several defaults
would have been wrong:

- **TypeScript 5.9.3**, not the registry's "latest" (7.x, the new Go-ported
  compiler): `typescript-eslint` doesn't support it yet.
- **ESLint 9.39.5**, not 10.x: `eslint-plugin-react` / `eslint-plugin-react-native`
  cap at ESLint 9.
- **Tailwind CSS 3.4.19**, not 4.x: NativeWind 4 (stable) only supports
  Tailwind v3; the v4-compatible NativeWind is still an RC. Using v3 for both
  `ui` and `ui-native` also means one preset format works for both.
- **Expo SDK 57 / React Native 0.86.3 / React 19.2.3**, not "latest" (58):
  chosen because NativeWind's SDK-57-aligned reanimated/worklets pairing
  (`react-native-reanimated@4.5.5` + `react-native-worklets@0.10.5`) is what
  cleanly satisfies `expo-modules-core`'s peer range with no version
  conflicts - verified by actually running `pnpm install` and fixing what it
  flagged, not by reasoning about ranges on paper.

Revisit these when the ecosystem catches up - that's a version bump, not a
redesign, because nothing in the architecture depends on a specific major.

## `@rde/ui-native` ships source, not a build

Unlike `@rde/ui` (built with `tsup`), `@rde/ui-native`'s `main` points
straight at `src/index.ts`. NativeWind's `className` support is a JSX
transform that runs when the *consuming app's* Metro bundles the file: if the
library pre-compiled its JSX away before publishing (the usual
`react-native-builder-bob` flow), there would be no JSX left for NativeWind to
transform, and `className` would silently do nothing. Shipping source works
because every consumer today is inside this same pnpm workspace, and Metro
bundles workspace packages like local code. See `packages/ui-native/README.md`
before publishing this package outside the monorepo.

## Commands

```
pnpm install        # install everything
pnpm tokens:build    # rebuild packages/tokens/dist from the token source files
pnpm build           # build every package (turbo, cached)
pnpm lint            # eslint, every package
pnpm typecheck       # tsc --noEmit, every package
pnpm --filter docs dev          # Storybook dev server
pnpm --filter example-native start   # Expo dev server (needs a simulator/device)
pnpm changeset       # record a change for the next release
```

## Known gaps (deliberately deferred, not forgotten)

- Only one brand (`default`) exists. Adding a second is
  `src/primitive/color.<brand>.json` + listing it in `scripts/build.mjs`.
- Only `Button` exists. The next component that needs real a11y behavior
  (menu, dialog, combobox) should build on `radix-ui`'s primitives for web
  rather than hand-rolling focus/keyboard management.
- `icons` and `utils` packages were deliberately not scaffolded empty - add
  them when a real component needs one.
- Native rendering was verified by typecheck + lint, not by launching a
  simulator (none available in the environment this was scaffolded in).
