import { Pressable, View } from "react-native";
import { ChevronRight } from "lucide-react-native";
import type { TransactionDto } from "@starter/shared/types";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import {
  dateLabel,
  formatNumber,
  groupTransactions,
  signedRupiah,
  timeOf,
} from "../format";
import { CategoryTile } from "./category-bits";

// Transactions grouped by day (newest first), each day with its net total.
export function TransactionList({
  items,
  today,
  onPress,
  emptyLabel = "Belum ada transaksi.",
}: {
  items: TransactionDto[];
  today: string;
  onPress: (transaction: TransactionDto) => void;
  emptyLabel?: string;
}) {
  const groups = groupTransactions(items);
  if (groups.length === 0)
    return (
      <Text className="py-4 text-sm text-muted-foreground">{emptyLabel}</Text>
    );

  return (
    <View>
      {groups.map((group, groupIndex) => (
        <View
          key={group.date}
          className={cn(groupIndex > 0 && "mt-2 border-t border-border pt-3")}
        >
          <View className="flex-row items-center justify-between pb-1">
            <Text className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
              {dateLabel(group.date, today)}
            </Text>
            <Text className="text-xs font-semibold text-muted-foreground">
              {signedRupiah(group.net)}
            </Text>
          </View>
          {group.items.map((item, index) => (
            <Pressable
              key={item.id}
              onPress={() => onPress(item)}
              testID={`tx-${item.id}`}
              accessibilityRole="button"
              accessibilityLabel={`Lihat detail ${item.note}`}
              className={cn(
                "flex-row items-center gap-3 py-3 active:opacity-70",
                index < group.items.length - 1 && "border-b border-border",
              )}
            >
              <CategoryTile icon={item.category.icon} color={item.category.color} />
              <View className="min-w-0 flex-1 gap-0.5">
                <Text
                  numberOfLines={1}
                  className="text-sm font-semibold text-foreground"
                >
                  {item.note}
                </Text>
                <Text numberOfLines={1} className="text-xs text-muted-foreground">
                  {item.category.name} · {timeOf(item.createdAt)}
                </Text>
              </View>
              <Text
                className={cn(
                  "text-sm font-bold",
                  item.type === "income" ? "text-positive" : "text-foreground",
                )}
              >
                {item.type === "income" ? "+" : "\u2212"}Rp
                {formatNumber(item.amount)}
              </Text>
              <Icon as={ChevronRight} size={16} className="text-muted-foreground" />
            </Pressable>
          ))}
        </View>
      ))}
    </View>
  );
}
