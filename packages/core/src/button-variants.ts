import { cva, type VariantProps } from "class-variance-authority";

/**
 * Variant -> className mapping shared by @rde/ui (web, className applied via
 * React DOM) and @rde/ui-native (className applied at build time by NativeWind).
 * Both render layers stay in sync by importing this instead of redefining
 * their own class strings.
 */
export const buttonVariants = cva(
  "inline-flex items-center justify-center font-medium transition-colors disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary-hover active:bg-secondary-active",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive-hover active:bg-destructive-active",
        ghost: "bg-transparent text-foreground hover:bg-ghost-hover active:bg-ghost-active",
      },
      size: {
        sm: "h-btn-sm gap-btn-sm-gap px-btn-sm-x text-btn-sm rounded-btn-sm",
        md: "h-btn-md gap-btn-md-gap px-btn-md-x text-btn-md rounded-btn-md",
        lg: "h-btn-lg gap-btn-lg-gap px-btn-lg-x text-btn-lg rounded-btn-lg",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
