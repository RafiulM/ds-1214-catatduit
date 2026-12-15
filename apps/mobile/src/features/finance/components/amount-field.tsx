import { useState } from "react";
import { Pressable, TextInput, View } from "react-native";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { digitsOnly, formatAmountInput, formatShort } from "../format";
import { FieldLabel } from "./screen-parts";

// Rupiah amount field: the value is kept as digits ("25000") and displayed
// with thousand separators ("25.000"). Quick chips fill common amounts.
export function AmountField({
  value,
  onChange,
  quickAmounts,
  error,
  testID = "amount",
}: {
  value: string;
  onChange: (digits: string) => void;
  quickAmounts?: number[];
  error?: string;
  testID?: string;
}) {
  const [focused, setFocused] = useState(false);
  const hasError = Boolean(error);
  return (
    <View className="gap-2">
      <FieldLabel nativeID={`${testID}-label`}>Nominal</FieldLabel>
      <View
        className={cn(
          "h-16 flex-row items-center gap-2 rounded-2xl border-2 bg-background px-4",
          hasError
            ? "border-destructive"
            : focused
              ? "border-primary"
              : "border-border",
        )}
      >
        <Text className="text-xl font-bold text-muted-foreground">Rp</Text>
        <TextInput
          testID={testID}
          aria-labelledby={`${testID}-label`}
          value={formatAmountInput(value)}
          onChangeText={(text) => onChange(digitsOnly(text))}
          keyboardType="number-pad"
          placeholder="0"
          placeholderTextColor="#7C918A"
          maxLength={14}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="flex-1 p-0 text-3xl font-bold text-foreground"
          style={{ paddingVertical: 0 }}
        />
      </View>
      {error ? (
        <Text role="alert" className="text-xs font-semibold text-destructive">
          {error}
        </Text>
      ) : null}
      {quickAmounts && quickAmounts.length > 0 ? (
        <View className="flex-row flex-wrap gap-2">
          {quickAmounts.map((amount) => {
            const active = Number(value) === amount;
            return (
              <Pressable
                key={amount}
                onPress={() => onChange(String(amount))}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                testID={`quick-${amount}`}
                className={cn(
                  "h-9 items-center justify-center rounded-full border px-3 active:opacity-80",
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
                  {formatShort(amount)}
                </Text>
              </Pressable>
            );
          })}
        </View>
      ) : null}
    </View>
  );
}
