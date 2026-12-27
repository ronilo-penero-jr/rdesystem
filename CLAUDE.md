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

## Releases

Adapted from `inventory-api`'s release process to this repo's actual shape:
one branch (`main`), no deployment pipeline, and every package still
`private: true` (nothing is published to a registry yet). Don't import the
parts of that model that don't apply here (multi-branch promotion,
merge-bypass permissions, database migrations, ECS rollback) - if this repo
ever grows a real deploy pipeline or publishes packages publicly, extend this
section to match `inventory-api`'s pattern instead of improvising a new one.

### Versioning

- SemVer (`MAJOR.MINOR.PATCH[-PRERELEASE]`). The **root** `package.json#version`
  is the whole-repo release marker - it tracks milestones of the monorepo as a
  whole, separately from the individual version in each `packages/*/package.json`
  (those stay independent and only start mattering once a package is actually
  published; see "Publishing packages" below).
- Bump the root version only with `pnpm version` (never hand-edit the `version`
  field): `pnpm version patch|minor|major`, or `pnpm version prerelease --preid=rc`
  for a pre-release if one is ever needed. `pnpm version` creates a commit + an
  annotated tag; push both with `git push --follow-tags`.
- Tag format: `vX.Y.Z[-rc.N]`.

### What actually happens on a release

- **Nothing deploys.** This repo has no deployment pipeline. `.github/workflows/ci.yml`
  runs lint/typecheck/build on every push/PR to `main` regardless of tags - a
  tag triggers nothing extra. A release here is a version + documentation
  milestone (and a GitHub Release), not a deploy event.
- If `apps/docs` (Storybook) or any package is ever wired to actually deploy or
  publish on tag/push, document that pipeline here explicitly rather than
  assuming a future reader will infer it.

### Cutting a release

**Before executing any step below** (version bump, tag, push), present a short
plan - target version and a one-line summary of what's included - and get
explicit approval. An instruction that already names the exact version
("create a v0.1.0 release") counts as that approval for this one release;
don't re-ask for something already explicitly requested, but do still state
the plan before acting.

1. Confirm the working tree is clean and `pnpm lint && pnpm typecheck && pnpm build`
   pass on `main`.
2. `pnpm version <patch|minor|major>` on `main`.
3. `git push --follow-tags`.
4. Add a dated entry to "Release notes" below (newest first), then
   `gh release create vX.Y.Z --title vX.Y.Z --notes-file -` with that entry's
   text.

### Publishing packages (not done yet)

Every package under `packages/*` is `private: true` - `pnpm release`
(`pnpm build && changeset publish`) and `pnpm changeset` exist but have never
been run for an actual publish. Don't run either preemptively; a repo-level
release (above) is independent of ever publishing a package. When a package
is first made public, add the real publish flow here rather than assuming
the existing Changesets config is sufficient as-is.

### Release notes

Newest first. Add an entry here as part of cutting each release (step 4
above), not before, since the version number isn't final until the bump.

### v0.1.0 — 2026-12-27

- Initial release: monorepo scaffold (pnpm workspaces + Turborepo), the
  tiered token pipeline (`@rde/tokens`, Style Dictionary, primitive ->
  semantic, brand x light/dark x comfortable/compact), the shared Tailwind
  preset (`@rde/config-tailwind`), and shared variant logic (`@rde/core`).
- One component (`Button`) built as a full vertical slice: `@rde/ui` (web,
  Tailwind + Radix) and `@rde/ui-native` (React Native + NativeWind), both
  driven by the same `@rde/core` variants and the same generated tokens.
- `apps/docs` (Storybook, with a theme-switcher toolbar) and
  `apps/example-native` (Expo) prove both render layers end to end.
- CI (`.github/workflows/ci.yml`): lint, typecheck, build on every push/PR to
  `main`. No deployment pipeline yet.
- `CLAUDE.md` rules established: token tier discipline, pinned dependency
  versions (TypeScript 5.9.3, ESLint 9.39.5, Tailwind 3.4.19, Expo SDK 57 /
  RN 0.86.3 / React 19.2.3) with rationale, no `Co-Authored-By` in this repo,
  and this release process.
- All packages remain `private: true` - nothing is published to a registry.

### Hard rules

- Never execute a release (version bump, tag, push) without first presenting
  a plan and getting explicit approval - a message that already names the
  target version satisfies this for that release.
- Never bump the version by hand-editing `package.json` - use `pnpm version`.
- Never reuse or retag an already-published version number; cut a new patch
  instead.
- Never force-push over a published release tag.
- Never assume a tag or a push triggers a deploy - no pipeline is wired to
  either in this repo.
- Never run `pnpm release` / `changeset publish` unless explicitly asked to
  actually publish a package - every package is still private.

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
