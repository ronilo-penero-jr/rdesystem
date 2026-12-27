/**
 * Shared Tailwind preset. Every value below is a `var(--...)` reference into
 * the CSS custom properties that @rde/tokens generates (see
 * packages/tokens/dist/css/tokens.css) - never a literal color or size.
 *
 * That's what makes theme switching (brand / light-dark / density) a
 * `data-theme` attribute change at runtime: the generated CSS updates which
 * value each variable resolves to, and every utility class built from this
 * preset picks up the new value with no Tailwind rebuild.
 *
 * Consumed by apps/docs and packages/ui directly, and by packages/ui-native's
 * NativeWind config (which resolves these same `var()` references against
 * values injected by NativeWind's `vars()` - see packages/ui-native/README).
 */
/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        canvas: "var(--color-bg-canvas)",
        surface: "var(--color-bg-surface)",
        "surface-subtle": "var(--color-bg-subtle)",
        foreground: "var(--color-text-primary)",
        "foreground-secondary": "var(--color-text-secondary)",
        "foreground-muted": "var(--color-text-muted)",
        "foreground-inverse": "var(--color-text-inverse)",
        border: {
          DEFAULT: "var(--color-border-default)",
          strong: "var(--color-border-strong)",
          focus: "var(--color-border-focus)",
          danger: "var(--color-border-danger)",
        },
        primary: {
          DEFAULT: "var(--color-action-primary-bg)",
          hover: "var(--color-action-primary-bg-hover)",
          active: "var(--color-action-primary-bg-active)",
          foreground: "var(--color-action-primary-fg)",
        },
        secondary: {
          DEFAULT: "var(--color-action-secondary-bg)",
          hover: "var(--color-action-secondary-bg-hover)",
          active: "var(--color-action-secondary-bg-active)",
          foreground: "var(--color-action-secondary-fg)",
        },
        destructive: {
          DEFAULT: "var(--color-action-danger-bg)",
          hover: "var(--color-action-danger-bg-hover)",
          active: "var(--color-action-danger-bg-active)",
          foreground: "var(--color-action-danger-fg)",
        },
        ghost: {
          hover: "var(--color-action-ghost-bg-hover)",
          active: "var(--color-action-ghost-bg-active)",
        },
      },
      spacing: {
        "inset-sm": "var(--space-inset-sm)",
        "inset-md": "var(--space-inset-md)",
        "inset-lg": "var(--space-inset-lg)",
        "btn-sm-x": "var(--button-sm-padding-x)",
        "btn-sm-gap": "var(--button-sm-gap)",
        "btn-md-x": "var(--button-md-padding-x)",
        "btn-md-gap": "var(--button-md-gap)",
        "btn-lg-x": "var(--button-lg-padding-x)",
        "btn-lg-gap": "var(--button-lg-gap)",
        "input-sm-x": "var(--input-sm-padding-x)",
        "input-md-x": "var(--input-md-padding-x)",
        "input-lg-x": "var(--input-lg-padding-x)",
      },
      height: {
        "btn-sm": "var(--button-sm-height)",
        "btn-md": "var(--button-md-height)",
        "btn-lg": "var(--button-lg-height)",
        "input-sm": "var(--input-sm-height)",
        "input-md": "var(--input-md-height)",
        "input-lg": "var(--input-lg-height)",
      },
      fontSize: {
        "btn-sm": "var(--button-sm-font-size)",
        "btn-md": "var(--button-md-font-size)",
        "btn-lg": "var(--button-lg-font-size)",
        "input-sm": "var(--input-sm-font-size)",
        "input-md": "var(--input-md-font-size)",
        "input-lg": "var(--input-lg-font-size)",
      },
      borderRadius: {
        DEFAULT: "var(--radius-default)",
        "btn-sm": "var(--button-sm-radius)",
        "btn-md": "var(--button-md-radius)",
        "btn-lg": "var(--button-lg-radius)",
        "input-sm": "var(--input-sm-radius)",
        "input-md": "var(--input-md-radius)",
        "input-lg": "var(--input-lg-radius)",
      },
      fontFamily: {
        sans: "var(--font-family-sans)",
        mono: "var(--font-family-mono)",
      },
    },
  },
};
