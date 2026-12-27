import * as React from "react";
import { View, TextInput, type TextInputProps } from "react-native";
import { searchInputVariants, cn, type SearchInputVariantProps } from "@rde/core";
import { Button } from "./button.js";

export interface SearchBarProps extends TextInputProps, SearchInputVariantProps {
  /**
   * Called with the input's current value when the user submits a search -
   * the keyboard's search/return key, or pressing the search button. Never
   * called on every keystroke: this component intentionally has no
   * debounce, so a search only ever runs on an explicit submit.
   */
  onSearch: (value: string) => void;
  /** Label for the search button. Defaults to "Search". */
  searchLabel?: string;
  className?: string;
  inputClassName?: string;
  buttonClassName?: string;
}

export const SearchBar = React.forwardRef<React.ComponentRef<typeof TextInput>, SearchBarProps>(
  (
    {
      className,
      inputClassName,
      buttonClassName,
      size,
      onSearch,
      searchLabel = "Search",
      onChangeText,
      value,
      defaultValue,
      editable,
      ...props
    },
    ref,
  ) => {
    const valueRef = React.useRef(value ?? defaultValue ?? "");
    React.useEffect(() => {
      if (value !== undefined) valueRef.current = value;
    }, [value]);

    const submit = () => onSearch(valueRef.current);

    return (
      <View className={cn("flex-row gap-inset-sm", className)}>
        <TextInput
          ref={ref}
          accessibilityRole="search"
          returnKeyType="search"
          value={value}
          defaultValue={defaultValue}
          editable={editable}
          onChangeText={(text) => {
            valueRef.current = text;
            onChangeText?.(text);
          }}
          onSubmitEditing={submit}
          className={cn(searchInputVariants({ size }), inputClassName)}
          {...props}
        />
        <Button
          onPress={submit}
          size={size}
          disabled={editable === false}
          className={cn("shrink-0", buttonClassName)}
        >
          {searchLabel}
        </Button>
      </View>
    );
  },
);
SearchBar.displayName = "SearchBar";
