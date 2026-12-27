import { cva, type VariantProps } from "class-variance-authority";

/**
 * Variant -> className mapping for the text input half of SearchBar, shared
 * by @rde/ui (web) and @rde/ui-native (native) the same way buttonVariants is
 * - see button-variants.ts.
 */
export const searchInputVariants = cva(
  "min-w-0 flex-1 border border-border bg-surface text-foreground placeholder:text-foreground-muted outline-none transition-colors focus:border-border-focus disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "h-input-sm px-input-sm-x text-input-sm rounded-input-sm",
        md: "h-input-md px-input-md-x text-input-md rounded-input-md",
        lg: "h-input-lg px-input-lg-x text-input-lg rounded-input-lg",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export type SearchInputVariantProps = VariantProps<typeof searchInputVariants>;
