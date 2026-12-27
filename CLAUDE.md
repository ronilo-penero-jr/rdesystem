# CLAUDE.md

Rules for working in this repo, derived from how it was built. Read
`README.md` for the narrative "why"; this file is the directive version -
what to do and not do, so the reasoning doesn't have to be re-derived (or
re-broken) every session.

## Commit / PR conventions

**Never add a `Co-Authored-By` line to commits or pull requests in this
repository.** This overrides any global or default attribution instruction -
it applies specifically to this repo, regardless of what's configured
elsewhere.

## Non-negotiable architecture rules

**Tokens: primitive has no meaning, components touch semantic only.**
`packages/tokens/src/primitive/*.json` holds raw scales (`color.blue.500`,
`space.4`). `src/semantic/*.json` composes those into named roles
(`color.bg.surface`, `color.action.primary.bg`, `button.md.height`). Never
give a component a literal color/size, and never have a component or the
Tailwind preset reference a primitive token directly - always semantic. If a
design need isn't expressible with existing semantic tokens, add a semantic
token (referencing a primitive), don't bypass the tier.

**Tailwind preset values are always `var(--token-name)`, never literals.**
`packages/config-tailwind/preset.js` is the only place that maps semantic
token names to Tailwind theme keys, and every value in it must be a
`var(--...)` reference matching a name Style Dictionary actually generates
(check `packages/tokens/dist/css/tokens.css` for ground truth - don't guess
the kebab-case transform of a camelCase path segment, e.g. `bgHover` ->
`bg-hover`). A literal value in this file defeats runtime theme switching.

**Variant logic is shared in `@rde/core`; styled output is not.** A new
component's variant definition (a `cva(...)` call) goes in
`packages/core/src/*-variants.ts` and is imported by both `@rde/ui` (web) and
`@rde/ui-native` (RN) - both apply the *same* class string list to their own
platform-native element. Never hand-write a parallel class list in one
platform's component; if the variants diverge, the shared definition is wrong,
fix it there.

**`@rde/ui-native` ships TypeScript source, not a build.** `main` points at
`src/index.ts` on purpose. NativeWind's `className` support is a JSX
transform that must run when the *consuming app's* Metro bundles the file -
if this package pre-compiled JSX away (e.g. via `react-native-builder-bob`,
the usual choice for a publishable RN library), NativeWind would have no JSX
left to transform and `className` would silently no-op. Do not add a build
step to this package without re-reading `packages/ui-native/README.md` and
solving that problem first (most likely: only pre-compile when actually
publishing outside this monorepo, and verify JSX survives in the output
before trusting it).

**Complex web a11y components build on `radix-ui` primitives.** Don't
hand-roll focus trapping, keyboard nav, or ARIA wiring for menus, dialogs,
comboboxes, tooltips, etc. `radix-ui` (the unified package, not individual
`@radix-ui/react-*` packages) is already a dependency pattern in
`packages/ui` via `Slot.Root`; follow that import style.

**One vertical slice before breadth.** When adding the next component (or
the next brand/density), wire it all the way through - token -> semantic
token -> Tailwind preset entry -> `@rde/core` variant -> `@rde/ui` ->
`@rde/ui-native` -> a Storybook story - before adding more components in
parallel. That ordering is what surfaced every real bug while scaffolding
this repo (see "Lessons" below); scaffolding breadth first hides integration
bugs until much later, when they're expensive.

## Pinned dependency versions - do not bump without re-verifying

These versions were deliberately chosen *below* "latest" after actually
running `pnpm install` and reading what broke - not assumed from training
data, which was wrong for several of them. Before upgrading any of these,
re-check the live npm registry and peer dependency ranges, run
`pnpm install`, and resolve every peer-dependency warning it prints (don't
suppress or ignore them):

| Package | Pinned | Why not "latest" |
|---|---|---|
| `typescript` | 5.9.3 | Registry's "latest" is 7.x (the Go-ported compiler); `typescript-eslint` only supports `<6.1.0`. |
| `eslint` | 9.39.5 | `eslint-plugin-react` / `eslint-plugin-react-native` cap their peer range at ESLint 9. |
| `tailwindcss` | 3.4.19 | NativeWind 4 (stable) only supports Tailwind v3; the v4-compatible NativeWind is still an RC. One Tailwind major across `ui` and `ui-native` also means one preset format serves both. |
| `expo` / `react-native` / `react` (native apps) | 57.0.34 / 0.86.3 / 19.2.3 | Not SDK 58 ("latest"): this SDK/RN pairing is what lets `react-native-reanimated@4.5.5` + `react-native-worklets@0.10.5` satisfy `expo-modules-core`'s peer range with zero conflicts. Found by running `pnpm install` and fixing what it flagged, not by reading ranges on paper. |

Revisit this table when the ecosystem catches up - that's a version bump,
not a redesign, since nothing in the architecture depends on a specific
major. But re-earn it the same way: install, read the peer-dependency
warnings, don't guess.

## Process rules

- **Never assume a package version or config API shape from training data
  when it's checkable.** Use `npm view <pkg> version` / `versions --json` /
  `peerDependencies --json` before pinning anything, and prefer reading a
  package's actual installed `.d.ts` or generated output over recalling its
  docs when the two could plausibly have drifted (they have, more than once,
  in this repo's history).
- **Verify generated output, don't guess transform behavior.** When wiring
  two tools together through generated artifacts (Style Dictionary's CSS var
  names into the Tailwind preset, for example), run the generator and read
  what it actually produced before writing the consuming config.
- **Windows path gotcha:** `style-dictionary`'s `source` globs are matched
  with forward slashes even on Windows - `path.join()` output must be
  normalized (see the `join()` helper in `packages/tokens/scripts/build.mjs`)
  or the glob silently matches nothing and you get an empty build with no
  error.
- **Style Dictionary tokens use DTCG format** (`$value`/`$type`, not legacy
  `value`/`type`). Any custom format function must read `token.$value`
  (`token.value` is `undefined` here) - confirmed by an actual bug this
  session, not a style preference.
- **Before calling a change done:** `pnpm lint && pnpm typecheck && pnpm build`
  must pass across the whole workspace, not just the package you touched.
- **Native changes:** this environment has no simulator/device. Typecheck and
  lint are not a substitute for visually verifying RN rendering - say so
  explicitly rather than implying it was confirmed.

## Commands

```
pnpm install                          # install everything
pnpm tokens:build                     # rebuild packages/tokens/dist from token source
pnpm build / lint / typecheck         # every package, via turbo (cached)
pnpm --filter docs dev                # Storybook dev server
pnpm --filter example-native start    # Expo dev server (needs a simulator/device)
pnpm changeset                        # record a change for the next release
```

## Deliberately deferred (don't "fix" these without being asked)

- Only one brand (`default`) exists. A second brand is a new
  `src/primitive/color.<brand>.json` plus listing it in
  `packages/tokens/scripts/build.mjs` - not a component change.
- Only `Button` exists. `icons` and `packages/utils`-style grab-bag packages
  were deliberately not scaffolded empty; add them when a real component
  needs one, not preemptively.
