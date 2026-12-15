import {
  BusFront,
  Ellipsis,
  Gamepad2,
  Gift,
  ReceiptText,
  ShoppingBag,
  Utensils,
  Wallet,
  type LucideIcon,
} from "lucide-react-native";

// The API stores a category's icon name; the app maps it to a Lucide icon.
const ICONS: Record<string, LucideIcon> = {
  utensils: Utensils,
  "bus-front": BusFront,
  "shopping-bag": ShoppingBag,
  "receipt-text": ReceiptText,
  "gamepad-2": Gamepad2,
  ellipsis: Ellipsis,
  wallet: Wallet,
  gift: Gift,
};

export function categoryIcon(name: string): LucideIcon {
  return ICONS[name] ?? Ellipsis;
}
