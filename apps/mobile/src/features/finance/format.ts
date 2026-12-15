import type { TransactionDto } from "@starter/shared/types";

// Pure formatting and money rules for CatatDuit. Screens import these instead
// of re-implementing Rupiah or date parsing.

export const MONTH_NAMES = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];
export const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];
export const DAY_NAMES = [
  "Minggu",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];

export function formatNumber(value: number): string {
  return String(Math.round(Math.abs(value))).replace(
    /\B(?=(\d{3})+(?!\d))/g,
    ".",
  );
}

export function rupiah(value: number): string {
  return (value < 0 ? "\u2212" : "") + "Rp" + formatNumber(value);
}

export function signedRupiah(value: number): string {
  if (value === 0) return "Rp0";
  return (value > 0 ? "+" : "\u2212") + "Rp" + formatNumber(value);
}

export function formatCompact(value: number): string {
  if (value >= 1_000_000_000)
    return "Rp" + (value / 1_000_000_000).toFixed(2).replace(".", ",") + "M";
  if (value >= 1_000_000)
    return "Rp" + (value / 1_000_000).toFixed(2).replace(".", ",") + "jt";
  if (value >= 1_000) return "Rp" + Math.round(value / 1_000) + "rb";
  return rupiah(value);
}

export function formatShort(value: number): string {
  if (value >= 1_000_000)
    return String(value / 1_000_000).replace(".", ",") + "jt";
  return String(value / 1_000) + "rb";
}

export function digitsOnly(text: string): string {
  return text.replace(/\D/g, "").slice(0, 10);
}

export function formatAmountInput(digits: string): string {
  return digits ? formatNumber(Number(digits)) : "";
}

export function newClientId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}${Math.random().toString(36).slice(2, 10)}`;
}

// --- Dates (always local calendar days, never UTC-shifted) ------------------

export function toIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function todayIso(): string {
  return toIsoDate(new Date());
}

export function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

export function addDays(iso: string, delta: number): string {
  const [year, month, day] = iso.split("-").map(Number);
  return toIsoDate(new Date(year, month - 1, day + delta));
}

export function monthKeyOf(iso: string): string {
  return iso.slice(0, 7);
}

export function daysInMonth(month: string): number {
  const [year, monthNumber] = month.split("-").map(Number);
  return new Date(year, monthNumber, 0).getDate();
}

export function shiftMonth(month: string, delta: number): string {
  const [year, monthNumber] = month.split("-").map(Number);
  const date = new Date(year, monthNumber - 1 + delta, 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

export function monthLabel(month: string): string {
  const [year, monthNumber] = month.split("-").map(Number);
  return `${MONTH_NAMES[monthNumber - 1]} ${year}`;
}

export function shortMonthLabel(month: string): string {
  const [year, monthNumber] = month.split("-").map(Number);
  return `${SHORT_MONTHS[monthNumber - 1]} ${year}`;
}

export function dateLong(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return `${DAY_NAMES[date.getDay()]}, ${day} ${MONTH_NAMES[month - 1]} ${year}`;
}

export function dateLabel(iso: string, today: string): string {
  if (iso === today) return "Hari ini";
  if (iso === addDays(today, -1)) return "Kemarin";
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return `${DAY_NAMES[date.getDay()]}, ${day} ${SHORT_MONTHS[month - 1]}`;
}

export function timeOf(isoTimestamp: string): string {
  const date = new Date(isoTimestamp);
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}.${minutes}`;
}

// --- Recap, boncos warning, and spending limits -----------------------------

export type RecapLevel = "safe" | "warn" | "over";

export function recapState(income: number, expense: number) {
  const sisa = income - expense;
  const ratio = income > 0 ? expense / income : expense > 0 ? 2 : 0;
  const pct = Math.round(ratio * 100);
  const level: RecapLevel = ratio > 1 ? "over" : ratio >= 0.8 ? "warn" : "safe";
  return { sisa, ratio, pct, level };
}

export function statusLabel(level: RecapLevel): string {
  return level === "over" ? "Boncos" : level === "warn" ? "Waspada" : "Aman";
}

export function recapAlert(income: number, expense: number) {
  const { level, pct, sisa } = recapState(income, expense);
  if (level === "over")
    return {
      level,
      title: "Boncos bulan ini",
      message: `Pengeluaran ${rupiah(-sisa)} lebih besar dari pemasukan. Yuk rem pengeluaran mulai sekarang.`,
    };
  if (level === "warn")
    return {
      level,
      title: "Awas boncos!",
      message: `Pengeluaran sudah ${pct}% dari pemasukan bulan ini. Sisa ${rupiah(sisa)} — jaga sampai akhir bulan.`,
    };
  return null;
}

export function budgetState(spent: number, limit: number) {
  const ratio = limit > 0 ? spent / limit : spent > 0 ? 2 : 0;
  const pct = Math.round(ratio * 100);
  const level: RecapLevel = ratio > 1 ? "over" : ratio >= 0.8 ? "warn" : "safe";
  return { ratio, pct: Math.min(100, Math.max(0, pct)), rawPct: pct, level };
}

export function dailyLimitCaption(spent: number, limit: number): string {
  const { level } = budgetState(spent, limit);
  if (level === "over")
    return `Batas harian lewat ${rupiah(spent - limit)}. Rem pengeluaran dulu ya.`;
  if (level === "warn")
    return `Hampir mentok! Sisa ${rupiah(limit - spent)} lagi hari ini.`;
  return `Aman. Sisa ${rupiah(limit - spent)} lagi untuk hari ini.`;
}

export function monthlyLimitCaption(spent: number, limit: number): string {
  const { level, rawPct } = budgetState(spent, limit);
  if (level === "over")
    return `Batas bulanan lewat ${rupiah(spent - limit)}. Yuk tekan pengeluaran bulan ini.`;
  if (level === "warn")
    return `Hampir mentok! Terpakai ${rawPct}% dari batas bulanan.`;
  return `Terpakai ${rawPct}% dari batas bulanan. Sisa ${rupiah(limit - spent)}.`;
}

// --- Lists, charts, and CSV -------------------------------------------------

export type TransactionGroup = {
  date: string;
  net: number;
  items: TransactionDto[];
};

export function groupTransactions(items: TransactionDto[]): TransactionGroup[] {
  const groups: TransactionGroup[] = [];
  const indexByDate = new Map<string, number>();
  for (const item of items) {
    let index = indexByDate.get(item.transactionDate);
    if (index === undefined) {
      index = groups.length;
      indexByDate.set(item.transactionDate, index);
      groups.push({ date: item.transactionDate, net: 0, items: [] });
    }
    const group = groups[index];
    group.items.push(item);
    group.net += item.type === "income" ? item.amount : -item.amount;
  }
  return groups.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function peakDayOf(daily: { day: number; amount: number }[]) {
  let best: { day: number; amount: number } | null = null;
  for (const entry of daily)
    if (entry.amount > 0 && (!best || entry.amount > best.amount)) best = entry;
  return best;
}

export function averagePerDay(expense: number, days: number): number {
  return days > 0 ? Math.round(expense / days) : 0;
}

export function categoryShares(amounts: number[], total: number) {
  const safeTotal = total > 0 ? total : 1;
  let offset = 0;
  return amounts.map((amount) => {
    const pct = (amount / safeTotal) * 100;
    const share = { pct, offset };
    offset += pct;
    return share;
  });
}

export function csvCell(value: string | number): string {
  const text = String(value);
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function buildCsv(items: TransactionDto[]): string {
  const header = ["Tanggal", "Jenis", "Kategori", "Catatan", "Nominal"];
  const rows = items.map((item) => [
    item.transactionDate,
    item.type === "income" ? "Pemasukan" : "Pengeluaran",
    item.category.name,
    item.note,
    String(item.amount),
  ]);
  return (
    [header, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n") +
    "\r\n"
  );
}
