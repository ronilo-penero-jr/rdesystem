import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge's "font-size" validator only recognizes stock Tailwind size
 * keywords (sm, lg, 2xl, ...), so our token-derived classes like
 * `text-btn-md` or `text-input-md` fall through to its "text-color" group by
 * default - colliding with and silently deleting real color classes like
 * `text-foreground` (same `text-` prefix, "last one wins" rule). Every
 * fontSize key the Tailwind preset defines must be listed here too, or this
 * bug resurfaces for it.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        "text-btn-sm",
        "text-btn-md",
        "text-btn-lg",
        "text-input-sm",
        "text-input-md",
        "text-input-lg",
      ],
    },
  },
});

/** Merge Tailwind/NativeWind class lists, letting later classes win over conflicting earlier ones. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
