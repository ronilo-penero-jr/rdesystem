# DESIGN.md

The design-level source of truth for this design system: what the tokens
*are* and what they mean. `CLAUDE.md`'s "Non-negotiable architecture rules"
section covers how that gets enforced in code (semantic-only components,
`var(...)` Tailwind preset, shared variant logic) — read this file for the
"what," that one for the "how."

This is also the baseline every consuming project's own `DESIGN.md` is
written against. A project may deviate (different brand color, different
density default, a component that doesn't exist here yet) — when it does,
that deviation belongs in the *project's* `DESIGN.md`, not here.

## Token tiers

Two tiers, defined in `packages/tokens/src/`:

- **Primitive** (`primitive/*.json`) — raw scales with no assigned meaning:
  `color.blue.600`, `space.4`, `radius.md`. Never referenced directly by a
  component or consuming app.
- **Semantic** (`semantic/*.json`) — named roles that reference primitives:
  `color.bg.surface`, `color.action.primary.bg`, `button.md.height`.
  Components and consuming apps only ever touch this tier.

## Axes

- **Brand** — only `default` exists today. A second brand is a new
  `primitive/color.<brand>.json`, not a semantic or component change.
- **Theme** — `light` / `dark` (`semantic/color.light.json`,
  `semantic/color.dark.json`). Same semantic role names, different primitive
  references per theme.
- **Density** — `compact` / `comfortable` (`semantic/size.compact.json`,
  `semantic/size.comfortable.json`). Same role names (`button.md.height`,
  `space.inset.md`), different primitive scale step per density.

## Primitive scales

- **Color**: `gray` (0–1000), `blue`, `red`, `green`, `amber` — each a
  50–900(/1000) numeric scale, e.g. `color.blue.600`.
- **Font**: `family` (`sans`: Inter / system-ui; `mono`: JetBrains Mono /
  ui-monospace), `weight` (regular 400 → bold 700), `size` (`xs` 12px →
  `3xl` 28px), `lineHeight` (`tight` 1.2, `normal` 1.5, `relaxed` 1.7).
- **Radius**: `none` 0px, `sm` 4px, `md` 6px, `lg` 8px, `xl` 12px, `full`
  9999px.
- **Space**: `0`, `px` (1px), `0_5`...`24` on a 4px-ish scale up to 96px.

## Semantic roles

### Color (per theme)

- `bg.canvas` / `bg.surface` / `bg.subtle` — page background, raised
  surface, subtly-differentiated background.
- `text.primary` / `text.secondary` / `text.muted` / `text.inverse`.
- `border.default` / `border.strong` / `border.focus` / `border.danger`.
- `action.<primary|secondary|danger|ghost>.<bg|bgHover|bgActive|fg>` — the
  four interactive-surface kinds, each with rest/hover/active background
  plus a foreground color.

### Size (per density)

- `space.inset.<sm|md|lg>` — padding scale for contained elements.
- `radius.default`.
- `button.<sm|md|lg>.<height|paddingX|gap|fontSize|radius>` — every button
  size is fully derived from primitives through these roles; no button
  dimension is a literal.

## Rule: a design doc is not done until it's tokens

A value written down here (or in a project's `DESIGN.md`) isn't "in the
design system" until it exists as an actual token a component or app can
reference. Prose describing a color or spacing decision is a draft; the
semantic token entry is the real artifact.

## Components

`Button` and `SearchBar` exist today (`@rde/core` variants, `@rde/ui` web,
`@rde/ui-native` native) — see `CLAUDE.md`'s "deliberately deferred" section
before assuming a missing component is an oversight.

## Rule: search is never debounced

A search input must never fire its search on a debounced keystroke timer.
Debounced-as-you-type search is non-negotiable *out*: it makes the result set
change under the user's cursor at an interval they didn't ask for, hides
whether a search is "live" or stale, and costs a network/query call per
keystroke instead of per intent.

Every search control instead:

- Always renders a visible search button next to the input - there is no
  icon-only or button-less search field in this system.
- Submits on explicit intent only: clicking that button, or pressing Enter/
  Return while focused in the field. Nothing else triggers a search.

`SearchBar` (`@rde/ui`, `@rde/ui-native`) is the implementation of this rule -
on web it's a native `<form>` so Enter-to-submit comes for free and correct
(no manual keydown handling); on native, the keyboard's search/return key
and the button both call the same submit handler. Don't build a new
search field that bypasses `SearchBar` to add live/instant results; if a
future need genuinely requires live results, that's a deliberate product
decision to revisit this rule, not a default to slide back into per-component.

### SearchBar sizing tokens (per density)

- `input.<sm|md|lg>.<height|paddingX|fontSize|radius>` - same shape as the
  `button.*` roles above, and deliberately matched height-for-height per size
  (`input.md.height` == `button.md.height`, etc.) so a `SearchBar` and an
  adjacent `Button` of the same size align in a row without extra styling.
