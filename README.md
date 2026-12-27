# rdesystem

A cross-platform design system: shared design tokens, a React web component
library, and a React Native component library, built so the same visual
language can be reused across promotional sites, SaaS apps, ERPs, and mobile
apps without copy-pasting components between repos.

> Working on this repo with Claude Code? Read [`CLAUDE.md`](./CLAUDE.md)
> first - it has the non-negotiable architecture rules, the pinned dependency
> versions and why, and the process rules that caught real bugs while this
> was scaffolded.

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

## Pinned versions, and why `@rde/ui-native` ships source

Dependencies here are deliberately pinned below "latest" in a few places
(TypeScript, ESLint, Tailwind, the Expo/React Native trio), and
`@rde/ui-native` ships TypeScript source rather than a build. Both decisions
came from real breakage, not preference - see the version table and the JSX
transform explanation in [`CLAUDE.md`](./CLAUDE.md#pinned-dependency-versions---do-not-bump-without-re-verifying)
rather than duplicating it here; that file is what stays current as the
ecosystem catches up.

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
