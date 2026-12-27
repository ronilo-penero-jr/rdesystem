import * as React from "react";
import { searchInputVariants, cn, type SearchInputVariantProps } from "@rde/core";
import { Button } from "./button.js";

export interface SearchBarProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "type">,
    SearchInputVariantProps {
  /**
   * Called with the input's current value when the user submits a search -
   * pressing Enter in the field, or clicking the search button. Never called
   * on every keystroke: this component intentionally has no debounce, so a
   * search only ever runs on an explicit submit.
   */
  onSearch: (value: string) => void;
  /** Label/content for the search button. Defaults to "Search". */
  searchLabel?: React.ReactNode;
  className?: string;
  inputClassName?: string;
  buttonClassName?: string;
}

export const SearchBar = React.forwardRef<HTMLInputElement, SearchBarProps>(
  (
    {
      className,
      inputClassName,
      buttonClassName,
      size,
      onSearch,
      searchLabel = "Search",
      "aria-label": ariaLabel = "Search",
      ...props
    },
    ref,
  ) => {
    const inputRef = React.useRef<HTMLInputElement>(null);
    React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      onSearch(inputRef.current?.value ?? "");
    };

    return (
      <form role="search" className={cn("flex gap-inset-sm", className)} onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          type="search"
          aria-label={ariaLabel}
          className={cn(searchInputVariants({ size }), inputClassName)}
          {...props}
        />
        <Button
          type="submit"
          size={size}
          disabled={props.disabled}
          className={cn("shrink-0", buttonClassName)}
        >
          {searchLabel}
        </Button>
      </form>
    );
  },
);
SearchBar.displayName = "SearchBar";
