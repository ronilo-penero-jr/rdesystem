import * as React from "react";
import { Pressable, Text, type PressableProps } from "react-native";
import { buttonVariants, cn, type ButtonVariantProps } from "@rde/core";

export interface ButtonProps extends PressableProps, ButtonVariantProps {
  children?: React.ReactNode;
}

export const Button = React.forwardRef<React.ComponentRef<typeof Pressable>, ButtonProps>(
  ({ className, variant, size, children, ...props }, ref) => {
    // RN's <Text> does not inherit color/fontSize from an ancestor <Pressable>
    // (that only happens Text-in-Text), so the same variant classes are
    // applied to both: Pressable picks up layout/bg/radius/press-state
    // utilities, Text picks up color/fontSize - each ignores what doesn't
    // apply to it.
    const classes = buttonVariants({ variant, size });
    return (
      <Pressable ref={ref} className={cn(classes, className)} {...props}>
        <Text className={classes}>{children}</Text>
      </Pressable>
    );
  },
);
Button.displayName = "Button";
