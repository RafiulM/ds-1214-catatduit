import type { FinanceTransactionType } from "@starter/shared/types";

// Presentation details that are not part of the API contract.

export const QUICK_AMOUNTS: Record<FinanceTransactionType, number[]> = {
  expense: [10_000, 20_000, 50_000, 100_000],
  income: [500_000, 1_000_000, 2_000_000, 5_000_000],
};

// Category color keys stored in PostgreSQL map to the prototype's pastel tiles.
export const CATEGORY_STYLES: Record<
  string,
  { tile: string; ink: string; bar: string }
> = {
  yellow: { tile: "#FFDD99", ink: "#7A4E00", bar: "#FFDD99" },
  blue: { tile: "#67E2EB", ink: "#0B5560", bar: "#67E2EB" },
  pink: { tile: "#FAB8FF", ink: "#6B1F78", bar: "#FAB8FF" },
  turquoise: { tile: "#51E0CD", ink: "#085A50", bar: "#51E0CD" },
  violet: { tile: "#E7E7FF", ink: "#3D3DB5", bar: "#7070FF" },
  slate: { tile: "#EBE7E1", ink: "#455252", bar: "#C4CCCC" },
  mint: { tile: "#C4F5DB", ink: "#046645", bar: "#046645" },
  lime: { tile: "#D0FF64", ink: "#445E00", bar: "#D0FF64" },
};

export function categoryStyle(color: string) {
  return CATEGORY_STYLES[color] ?? CATEGORY_STYLES.slate;
}

// Fixed brand colors for the dark-green recap hero and status tones.
export const TONES = {
  brand: "#046645",
  brandActive: "#0F4D38",
  panel: "#0C5B45",
  panelBorder: "#26705A",
  track: "#0A4033",
  mint: "#CDFACE",
  lime: "#D0FF64",
  pink: "#FAB8FF",
  ink: "#001F1F",
  positive: "#046645",
  positiveSoft: "#C4F5DB",
  warning: "#A36A14",
  warningStrong: "#7A4708",
  warningSoft: "#FFFAE6",
  danger: "#B8252F",
  dangerSoft: "#FCEFF1",
  heroWarning: "#FFC857",
  heroDanger: "#FF8A8A",
  card: "#FFFFFF",
  borderSubtle: "#EBE7E1",
  border: "#C4CCCC",
} as const;

export const EXPORT_PRESETS = [
  { id: "week", label: "7 hari terakhir", fromOffset: -6 },
  { id: "month", label: "Bulan ini", monthStart: true },
] as const;
