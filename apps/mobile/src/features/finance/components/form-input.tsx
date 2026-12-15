import { useState } from "react";
import { TextInput, type TextInputProps } from "react-native";
import { cn } from "@/lib/utils";

// Text input styled like the CatatDuit prototype: rounded, thick border that
// turns brand green while focused.
export function FormInput({
  className,
  onFocus,
  onBlur,
  ...props
}: TextInputProps & { className?: string }) {
  const [focused, setFocused] = useState(false);
  return (
    <TextInput
      placeholderTextColor="#7C918A"
      {...props}
      onFocus={(event) => {
        setFocused(true);
        onFocus?.(event);
      }}
      onBlur={(event) => {
        setFocused(false);
        onBlur?.(event);
      }}
      className={cn(
        "h-12 w-full rounded-xl border-2 bg-background px-4 text-base text-foreground",
        focused ? "border-primary" : "border-border",
        className,
      )}
    />
  );
}
