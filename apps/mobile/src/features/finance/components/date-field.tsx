import { useState } from "react";
import { Pressable, TextInput, View } from "react-native";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { addDays, isValidIsoDate } from "../format";
import { FieldLabel } from "./screen-parts";

// Transaction date: quick chips for today/yesterday plus a YYYY-MM-DD field
// for any other day.
export function DateField({
  value,
  onChange,
  today,
  testID = "date",
}: {
  value: string;
  onChange: (next: string) => void;
  today: string;
  testID?: string;
}) {
  const [focused, setFocused] = useState(false);
  const valid = isValidIsoDate(value);
  const options = [
    { label: "Hari ini", value: today, id: "today" },
    { label: "Kemarin", value: addDays(today, -1), id: "yesterday" },
  ];
  return (
    <View className="gap-2">
      <FieldLabel nativeID={`${testID}-label`}>Tanggal</FieldLabel>
      <View className="flex-row items-center gap-2">
        {options.map((option) => {
          const active = value === option.value;
          return (
            <Pressable
              key={option.id}
              onPress={() => onChange(option.value)}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              testID={`${testID}-${option.id}`}
              className={cn(
                "h-11 items-center justify-center rounded-full border px-3 active:opacity-80",
                active
                  ? "border-foreground bg-foreground"
                  : "border-border bg-card",
              )}
            >
              <Text
                className={cn(
                  "text-xs font-semibold",
                  active ? "text-lime" : "text-muted-foreground",
                )}
              >
                {option.label}
              </Text>
            </Pressable>
          );
        })}
        <TextInput
          testID={testID}
          aria-labelledby={`${testID}-label`}
          value={value}
          onChangeText={(text) =>
            onChange(text.replace(/[^0-9-]/g, "").slice(0, 10))
          }
          placeholder="YYYY-MM-DD"
          placeholderTextColor="#7C918A"
          autoCapitalize="none"
          autoCorrect={false}
          maxLength={10}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={cn(
            "h-11 min-w-0 flex-1 rounded-full border-2 bg-background px-3 text-sm font-semibold text-foreground",
            !valid
              ? "border-destructive"
              : focused
                ? "border-primary"
                : "border-border",
          )}
        />
      </View>
    </View>
  );
}
