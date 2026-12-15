import { Pressable, View } from "react-native";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Check,
} from "lucide-react-native";
import type {
  CategoryDto,
  FinanceTransactionType,
} from "@starter/shared/types";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { categoryIcon } from "../category-icon";
import { categoryStyle } from "../constants";

export function CategoryTile({
  icon,
  color,
  size = 40,
}: {
  icon: string;
  color: string;
  size?: number;
}) {
  const style = categoryStyle(color);
  const IconComponent = categoryIcon(icon);
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size >= 40 ? 14 : 10,
        backgroundColor: style.tile,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Icon as={IconComponent} size={Math.round(size * 0.5)} color={style.ink} />
    </View>
  );
}

export function categoryTestId(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const TYPES: {
  value: FinanceTransactionType;
  label: string;
  icon: typeof ArrowUpRight;
  activeIcon: string;
}[] = [
  {
    value: "expense",
    label: "Pengeluaran",
    icon: ArrowUpRight,
    activeIcon: "text-destructive",
  },
  {
    value: "income",
    label: "Pemasukan",
    icon: ArrowDownLeft,
    activeIcon: "text-positive",
  },
];

export function TypeToggle({
  value,
  onChange,
}: {
  value: FinanceTransactionType;
  onChange: (next: FinanceTransactionType) => void;
}) {
  return (
    <View
      className="flex-row gap-1 rounded-2xl border border-border bg-muted p-1"
      accessibilityRole="radiogroup"
      accessibilityLabel="Jenis transaksi"
    >
      {TYPES.map((option) => {
        const active = value === option.value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            accessibilityRole="radio"
            accessibilityState={{ selected: active }}
            testID={`type-${option.value}`}
            className={cn(
              "h-11 flex-1 flex-row items-center justify-center gap-1.5 rounded-xl border",
              active
                ? "border-border bg-card"
                : "border-transparent bg-transparent",
            )}
          >
            <Icon
              as={option.icon}
              size={16}
              className={active ? option.activeIcon : "text-muted-foreground"}
            />
            <Text
              className={cn(
                "text-sm font-semibold",
                active ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function CategoryPicker({
  categories,
  value,
  onChange,
  testIDPrefix = "category",
}: {
  categories: CategoryDto[];
  value: string;
  onChange: (id: string) => void;
  testIDPrefix?: string;
}) {
  return (
    <View className="flex-row flex-wrap justify-between gap-y-2">
      {categories.map((category) => {
        const active = category.id === value;
        return (
          <Pressable
            key={category.id}
            onPress={() => onChange(category.id)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            testID={`${testIDPrefix}-${categoryTestId(category.name)}`}
            style={{ width: "31.5%", minHeight: 88 }}
            className={cn(
              "items-center justify-center gap-1.5 rounded-2xl border-2 p-2",
              active ? "border-primary bg-card" : "border-border bg-background",
            )}
          >
            {active ? (
              <View className="absolute right-1.5 top-1.5 size-5 items-center justify-center rounded-full bg-primary">
                <Icon as={Check} size={11} color="#CDFACE" />
              </View>
            ) : null}
            <CategoryTile icon={category.icon} color={category.color} />
            <Text
              className={cn(
                "text-xs font-semibold",
                active ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {category.name}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
