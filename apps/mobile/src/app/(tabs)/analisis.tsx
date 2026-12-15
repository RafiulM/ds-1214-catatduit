import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Circle } from "react-native-svg";
import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarDays,
  ChartPie,
  ChevronLeft,
  ChevronRight,
  Flame,
  Lightbulb,
  TriangleAlert,
} from "lucide-react-native";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { errorMessage } from "@/lib/api/client";
import { cn } from "@/lib/utils";
import {
  AppCard,
  ErrorBanner,
  ProgressBar,
  SectionTitle,
  StatusPill,
} from "@/features/finance/components/screen-parts";
import { categoryStyle, TONES } from "@/features/finance/constants";
import {
  SHORT_MONTHS,
  averagePerDay,
  categoryShares,
  daysInMonth,
  formatCompact,
  monthKeyOf,
  peakDayOf,
  recapAlert,
  recapState,
  rupiah,
  shiftMonth,
  shortMonthLabel,
  statusLabel,
  todayIso,
} from "@/features/finance/format";
import { useMonthSummary } from "@/features/finance/hooks";

const DONUT_SIZE = 118;
const DONUT_RADIUS = 46;
const DONUT_CIRCUMFERENCE = 2 * Math.PI * DONUT_RADIUS;

// Analisis: perbandingan masuk vs keluar, donut per kategori, dan tren harian
// untuk bulan yang dipilih.
export default function AnalisisScreen() {
  const insets = useSafeAreaInsets();
  const today = todayIso();
  const currentMonth = monthKeyOf(today);
  const [month, setMonth] = useState(currentMonth);
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [activeDay, setActiveDay] = useState<number | null>(null);
  const { width } = useWindowDimensions();
  const stacked = width < 360;

  const summary = useMonthSummary(month);
  const data = summary.data;
  const income = data?.income ?? 0;
  const expense = data?.expense ?? 0;
  const recap = recapState(income, expense);
  const alert = recapAlert(income, expense);
  const recapFill =
    recap.level === "over"
      ? TONES.heroDanger
      : recap.level === "warn"
        ? TONES.heroWarning
        : TONES.lime;
  const expenseFill =
    recap.level === "over" ? TONES.heroDanger : TONES.pink;

  const maxFlow = Math.max(income, expense, 1);
  const incomeWidth = Math.max(3, Math.round((income / maxFlow) * 100));
  const expenseWidth = Math.max(3, Math.round((expense / maxFlow) * 100));

  const monthNumber = Number(month.split("-")[1]);
  const monthIndex = monthNumber - 1;
  const elapsedDays =
    month === currentMonth ? Number(today.slice(8, 10)) : daysInMonth(month);
  const avgPerDay = averagePerDay(expense, elapsedDays);

  // For the current month only days that have happened so far are charted,
  // like a running daily trend; past months show every day.
  const todayDay = Number(today.slice(8, 10));
  const visibleDaily =
    month === currentMonth
      ? (data?.daily ?? []).filter((entry) => entry.day <= todayDay)
      : (data?.daily ?? []);
  const peak = peakDayOf(visibleDaily);
  const maxDaily = Math.max(peak?.amount ?? 0, 1);
  const effectiveDay = activeDay ?? peak?.day ?? null;
  const activeValue = effectiveDay
    ? (visibleDaily.find((entry) => entry.day === effectiveDay)?.amount ?? 0)
    : 0;

  const categories = data?.categories ?? [];
  const shares = categoryShares(
    categories.map((category) => category.amount),
    expense,
  );
  const activeIndex = activeCategoryId
    ? categories.findIndex(
        (category) => category.categoryId === activeCategoryId,
      )
    : -1;
  const activeCategory = activeIndex >= 0 ? categories[activeIndex] : null;
  const activeShare = activeIndex >= 0 ? shares[activeIndex] : null;
  const topCategory = categories[0] ?? null;
  const topShare = shares[0] ?? null;

  const dayCount = visibleDaily.length || daysInMonth(month);
  const xTicks = Array.from(
    new Set([1, Math.round(dayCount / 3), Math.round((2 * dayCount) / 3), dayCount]),
  );
  const canGoNext = month < currentMonth;

  function changeMonth(next: string) {
    setMonth(next);
    setActiveDay(null);
    setActiveCategoryId(null);
  }

  return (
    <View className="flex-1 bg-background">
      <View
        pointerEvents="none"
        className="absolute left-0 right-0 top-0 z-10 bg-background"
        style={{ height: insets.top }}
      />
      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: insets.top + 8,
          paddingBottom: 150,
          gap: 16,
        }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={summary.isRefetching}
            onRefresh={() => void summary.refetch()}
          />
        }
      >
        <View className="gap-1 pt-1">
          <Text
            role="heading"
            aria-level={1}
            className="text-3xl font-bold tracking-tight text-foreground"
          >
            Analisis
          </Text>
          <Text className="text-sm text-muted-foreground">
            Ke mana uangmu pergi, dalam satu layar.
          </Text>
        </View>

        <View
          className="overflow-hidden rounded-3xl p-5"
          style={{ backgroundColor: TONES.brand }}
          testID="analisis-hero"
        >
          <View
            pointerEvents="none"
            className="absolute -right-16 -top-20 size-48 rounded-full opacity-60"
            style={{ backgroundColor: TONES.panel }}
          />
          <View className="gap-4">
            <View className="flex-row items-center justify-between gap-2">
              <View className="flex-row items-center gap-2">
                <Icon as={ChartPie} size={18} color={TONES.lime} />
                <Text
                  className="text-xs font-semibold tracking-wide"
                  style={{ color: TONES.mint }}
                >
                  Analisis bulanan
                </Text>
              </View>
              <View
                className="flex-row items-center gap-1 rounded-full border p-1"
                style={{
                  backgroundColor: TONES.panel,
                  borderColor: TONES.panelBorder,
                }}
              >
                <Pressable
                  onPress={() => changeMonth(shiftMonth(month, -1))}
                  accessibilityRole="button"
                  accessibilityLabel="Lihat bulan sebelumnya"
                  testID="prev-month"
                  className="size-8 items-center justify-center rounded-full active:opacity-70"
                >
                  <Icon as={ChevronLeft} size={16} color={TONES.mint} />
                </Pressable>
                <Pressable
                  onPress={() => {
                    if (month !== currentMonth) changeMonth(currentMonth);
                  }}
                  accessibilityRole="button"
                  accessibilityLabel={
                    month === currentMonth
                      ? shortMonthLabel(month)
                      : "Kembali ke bulan ini"
                  }
                  testID="month-label"
                  className="min-w-[66px] items-center justify-center active:opacity-70"
                >
                  <Text
                    className="text-center text-xs font-semibold"
                    style={{ color: TONES.card }}
                  >
                    {shortMonthLabel(month)}
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => {
                    if (canGoNext) changeMonth(shiftMonth(month, 1));
                  }}
                  disabled={!canGoNext}
                  accessibilityRole="button"
                  accessibilityLabel="Lihat bulan berikutnya"
                  accessibilityState={{ disabled: !canGoNext }}
                  testID="next-month"
                  className={cn(
                    "size-8 items-center justify-center rounded-full active:opacity-70",
                    !canGoNext && "opacity-40",
                  )}
                >
                  <Icon as={ChevronRight} size={16} color={TONES.mint} />
                </Pressable>
              </View>
            </View>

            {data ? (
              <>
                <View className="gap-3">
                  <View className="gap-2">
                    <View className="flex-row items-center justify-between gap-2">
                      <View className="flex-row items-center gap-1.5">
                        <Icon as={ArrowDownLeft} size={16} color={TONES.lime} />
                        <Text
                          className="text-xs font-semibold"
                          style={{ color: TONES.mint }}
                        >
                          Pemasukan
                        </Text>
                      </View>
                      <Text
                        testID="hero-income"
                        className="text-[15px] font-bold"
                        style={{ color: TONES.card }}
                      >
                        {rupiah(income)}
                      </Text>
                    </View>
                    <ProgressBar
                      value={incomeWidth}
                      color={TONES.lime}
                      trackColor={TONES.track}
                      height={10}
                    />
                  </View>
                  <View className="gap-2">
                    <View className="flex-row items-center justify-between gap-2">
                      <View className="flex-row items-center gap-1.5">
                        <Icon as={ArrowUpRight} size={16} color={TONES.pink} />
                        <Text
                          className="text-xs font-semibold"
                          style={{ color: TONES.mint }}
                        >
                          Pengeluaran
                        </Text>
                      </View>
                      <Text
                        testID="hero-expense"
                        className="text-[15px] font-bold"
                        style={{ color: TONES.card }}
                      >
                        {rupiah(expense)}
                      </Text>
                    </View>
                    <ProgressBar
                      value={expenseWidth}
                      color={expenseFill}
                      trackColor={TONES.track}
                      height={10}
                    />
                  </View>
                </View>

                <View
                  className="flex-row items-end justify-between gap-3 border-t pt-4"
                  style={{ borderColor: TONES.panelBorder }}
                >
                  <View className="min-w-0 flex-1 gap-1">
                    <Text
                      className="text-sm font-medium"
                      style={{ color: TONES.mint }}
                    >
                      {recap.sisa < 0
                        ? "Kurang bulan ini"
                        : "Sisa uang bulan ini"}
                    </Text>
                    <Text
                      testID="hero-amount"
                      className="text-[34px] font-bold leading-tight tracking-tight"
                      style={{ color: recap.sisa < 0 ? TONES.pink : TONES.lime }}
                    >
                      {rupiah(recap.sisa)}
                    </Text>
                  </View>
                  <StatusPill label={statusLabel(recap.level)} bg={recapFill} />
                </View>

                {alert ? (
                  <View
                    testID="boncos-alert"
                    className="flex-row items-start gap-2 rounded-xl p-3"
                    style={{
                      backgroundColor:
                        alert.level === "over"
                          ? TONES.dangerSoft
                          : TONES.warningSoft,
                    }}
                  >
                    <Icon
                      as={TriangleAlert}
                      size={18}
                      color={
                        alert.level === "over"
                          ? TONES.danger
                          : TONES.warningStrong
                      }
                    />
                    <View className="min-w-0 flex-1 gap-0.5">
                      <Text
                        className="text-sm font-bold"
                        style={{
                          color:
                            alert.level === "over"
                              ? TONES.danger
                              : TONES.warningStrong,
                        }}
                      >
                        {alert.title}
                      </Text>
                      <Text
                        className="text-xs font-medium leading-5"
                        style={{
                          color:
                            alert.level === "over"
                              ? TONES.danger
                              : TONES.warningStrong,
                        }}
                      >
                        {alert.message}
                      </Text>
                    </View>
                  </View>
                ) : null}
              </>
            ) : summary.isPending ? (
              <View className="h-32 items-center justify-center">
                <ActivityIndicator color={TONES.lime} />
              </View>
            ) : (
              <ErrorBanner message={errorMessage(summary.error)} />
            )}
          </View>
        </View>

        <View className="flex-row gap-3">
          <View className="flex-1 gap-1.5 rounded-2xl border border-border bg-card p-4">
            <View className="flex-row items-center gap-1.5">
              <Icon as={CalendarDays} size={15} className="text-positive" />
              <Text className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                Rata-rata/hari
              </Text>
            </View>
            <Text
              testID="stat-avg"
              numberOfLines={1}
              className="text-lg font-bold text-foreground"
            >
              {rupiah(avgPerDay)}
            </Text>
            <Text className="text-xs font-medium text-muted-foreground">
              dari {elapsedDays} hari
            </Text>
          </View>
          <View className="flex-1 gap-1.5 rounded-2xl border border-border bg-card p-4">
            <View className="flex-row items-center gap-1.5">
              <Icon as={Flame} size={15} className="text-destructive" />
              <Text className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                Hari terboros
              </Text>
            </View>
            <Text
              testID="stat-peak"
              numberOfLines={1}
              className="text-lg font-bold text-foreground"
            >
              {peak ? `${peak.day} ${SHORT_MONTHS[monthIndex]}` : "—"}
            </Text>
            <Text className="text-xs font-medium text-muted-foreground">
              {peak ? rupiah(peak.amount) : "Belum ada pengeluaran"}
            </Text>
          </View>
        </View>

        <AppCard>
          <SectionTitle>Pengeluaran per Kategori</SectionTitle>

          {categories.length === 0 ? (
            <Text className="py-4 text-sm text-muted-foreground">
              Belum ada pengeluaran bulan ini.
            </Text>
          ) : (
            <View
              className={cn(
                stacked ? "flex-col items-stretch" : "flex-row items-center",
                "gap-4",
              )}
            >
              <View
                className={cn(
                  "relative",
                  stacked && "items-center self-center",
                )}
                style={{ width: DONUT_SIZE, height: DONUT_SIZE }}
              >
                <Svg width={DONUT_SIZE} height={DONUT_SIZE} viewBox="0 0 120 120">
                  <Circle
                    cx="60"
                    cy="60"
                    r={DONUT_RADIUS}
                    fill="none"
                    stroke={TONES.borderSubtle}
                    strokeWidth={15}
                  />
                  {categories.map((category, index) => {
                    const share = shares[index];
                    const length = (share.pct / 100) * DONUT_CIRCUMFERENCE;
                    const gap = Math.min(4, Math.max(length * 0.2, 0.5));
                    const dash = Math.max(length - gap, 0.6);
                    const offset =
                      (share.offset / 100) * DONUT_CIRCUMFERENCE + gap / 2;
                    const dimmed =
                      activeCategoryId !== null &&
                      activeCategoryId !== category.categoryId;
                    return (
                      <Circle
                        key={category.categoryId}
                        cx="60"
                        cy="60"
                        r={DONUT_RADIUS}
                        fill="none"
                        stroke={categoryStyle(category.color).bar}
                        strokeWidth={15}
                        strokeDasharray={[dash, DONUT_CIRCUMFERENCE - dash]}
                        strokeDashoffset={-offset}
                        transform="rotate(-90 60 60)"
                        opacity={dimmed ? 0.22 : 1}
                      />
                    );
                  })}
                </Svg>
                <View
                  pointerEvents="none"
                  className="absolute inset-0 items-center justify-center gap-0.5"
                >
                  <Text
                    testID="donut-center"
                    numberOfLines={1}
                    className="text-lg font-bold tracking-tight text-foreground"
                  >
                    {activeShare
                      ? `${Math.round(activeShare.pct)}%`
                      : formatCompact(expense)}
                  </Text>
                  <Text className="text-[11px] font-semibold text-muted-foreground">
                    {activeCategory ? activeCategory.name : "Total"}
                  </Text>
                </View>
              </View>

              <View className="flex-1 gap-1">
                {categories.map((category, index) => {
                  const active = activeCategoryId === category.categoryId;
                  const share = shares[index];
                  return (
                    <Pressable
                      key={category.categoryId}
                      onPress={() =>
                        setActiveCategoryId(active ? null : category.categoryId)
                      }
                      accessibilityRole="button"
                      accessibilityState={{ selected: active }}
                      testID={`legend-${category.name.toLowerCase()}`}
                      className={cn(
                        "flex-row items-center gap-1.5 rounded-lg px-1 py-1.5 active:opacity-80",
                        active && "bg-positive-soft",
                      )}
                    >
                      <View
                        style={{
                          backgroundColor: categoryStyle(category.color).bar,
                        }}
                        className="size-2 rounded-full"
                      />
                      <Text
                        numberOfLines={1}
                        className="flex-1 text-xs font-semibold text-foreground"
                      >
                        {category.name}
                      </Text>
                      <Text className="text-[11px] font-bold text-foreground">
                        {rupiah(category.amount)}
                      </Text>
                      <Text className="w-8 text-right text-[11px] font-semibold text-muted-foreground">
                        {Math.round(share.pct)}%
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          )}

          <View className="flex-row items-start gap-2 rounded-xl bg-muted p-3">
            <Icon as={Lightbulb} size={15} className="mt-0.5 text-warning" />
            <Text
              testID="insight"
              className="flex-1 text-xs font-medium leading-5 text-foreground"
            >
              {topCategory && topShare
                ? `${topCategory.name} jadi pos terbesar bulan ini: ${rupiah(topCategory.amount)} (${Math.round(topShare.pct)}%).`
                : "Belum ada pengeluaran bulan ini."}
            </Text>
          </View>
        </AppCard>

        <AppCard>
          <View className="flex-row flex-wrap items-center justify-between gap-2">
            <SectionTitle>Tren Harian</SectionTitle>
            <View className="h-8 items-center justify-center rounded-full border border-border bg-muted px-3">
              <Text
                testID="trend-active"
                className="text-[11px] font-bold text-foreground"
              >
                {effectiveDay
                  ? `${effectiveDay} ${SHORT_MONTHS[monthIndex]} · ${rupiah(activeValue)}`
                  : "Belum ada data"}
              </Text>
            </View>
          </View>

          <View>
            <View
              className="flex-row items-end gap-0.5 border-b border-border"
              style={{ height: 128 }}
            >
              {visibleDaily.map((entry) => {
                const active = effectiveDay === entry.day;
                const height = Math.max(
                  4,
                  Math.round((entry.amount / maxDaily) * 100),
                );
                return (
                  <Pressable
                    key={entry.day}
                    onPress={() => setActiveDay(entry.day)}
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                    accessibilityLabel={`Tanggal ${entry.day}: ${rupiah(entry.amount)}`}
                    testID={`bar-day-${entry.day}`}
                    style={{ flex: 1, height: `${height}%` }}
                    className={cn(
                      "rounded-t-lg",
                      active ? "bg-foreground" : "bg-primary",
                    )}
                  />
                );
              })}
            </View>
            <View className="flex-row justify-between pt-1.5">
              {xTicks.map((tick) => (
                <Text
                  key={tick}
                  className="text-[11px] font-semibold text-muted-foreground"
                >
                  {tick}
                </Text>
              ))}
            </View>
          </View>
        </AppCard>

        <Text className="text-center text-[11px] font-medium text-muted-foreground">
          CatatDuit · Tiga ketukan, boncos terhindar.
        </Text>
      </ScrollView>
    </View>
  );
}
