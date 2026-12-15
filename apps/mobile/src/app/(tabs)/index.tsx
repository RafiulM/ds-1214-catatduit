import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  CloudCheck,
  Gauge,
  Lock,
  TriangleAlert,
  Wallet,
  Zap,
} from "lucide-react-native";
import type {
  FinanceTransactionType,
  TransactionDto,
} from "@starter/shared/types";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { authClient } from "@/lib/auth-client";
import { errorMessage } from "@/lib/api/client";
import { cn } from "@/lib/utils";
import { AmountField } from "@/features/finance/components/amount-field";
import {
  CategoryPicker,
  TypeToggle,
} from "@/features/finance/components/category-bits";
import { DateField } from "@/features/finance/components/date-field";
import { FormInput } from "@/features/finance/components/form-input";
import {
  AppCard,
  ErrorBanner,
  FieldLabel,
  PrimaryButton,
  ProgressBar,
  SectionTitle,
  StatusPill,
  Toast,
} from "@/features/finance/components/screen-parts";
import { TransactionList } from "@/features/finance/components/transaction-list";
import { TransactionSheet } from "@/features/finance/components/transaction-sheet";
import { QUICK_AMOUNTS, TONES } from "@/features/finance/constants";
import {
  addDays,
  budgetState,
  dailyLimitCaption,
  dateLong,
  isValidIsoDate,
  monthKeyOf,
  newClientId,
  recapAlert,
  recapState,
  rupiah,
  shiftMonth,
  shortMonthLabel,
  statusLabel,
  todayIso,
} from "@/features/finance/format";
import {
  useBudgets,
  useCategories,
  useCreateTransaction,
  useMonthSummary,
  useTransactions,
} from "@/features/finance/hooks";
import { useToastMessage } from "@/features/finance/use-toast-message";

const DEFAULT_DAILY_LIMIT = 150_000;

// Halaman utama: rekap bulan ini, form catat transaksi tiga ketukan, batas
// harian, dan transaksi terbaru.
export default function CatatScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const today = todayIso();
  const currentMonth = monthKeyOf(today);
  const yesterday = addDays(today, -1);

  const [month, setMonth] = useState(currentMonth);
  const [type, setType] = useState<FinanceTransactionType>("expense");
  const [categoryId, setCategoryId] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(today);
  const [amountError, setAmountError] = useState("");
  const [formError, setFormError] = useState("");
  const [selectedTx, setSelectedTx] = useState<TransactionDto | null>(null);
  const { message, show } = useToastMessage();

  const categories = useCategories();
  const summary = useMonthSummary(month);
  const currentSummary = useMonthSummary(currentMonth);
  const budgets = useBudgets();
  const recent = useTransactions({ from: yesterday, to: today });
  const create = useCreateTransaction();

  const fullName = session?.user.name?.trim() || "Kamu";
  const firstName = fullName.split(/\s+/)[0];
  const initial = (fullName.charAt(0) || "C").toUpperCase();

  const typeCategories = (categories.data ?? []).filter(
    (category) => category.type === type,
  );
  const effectiveCategoryId = typeCategories.some(
    (category) => category.id === categoryId,
  )
    ? categoryId
    : (typeCategories[0]?.id ?? "");
  const selectedCategory = typeCategories.find(
    (category) => category.id === effectiveCategoryId,
  );

  const canGoNext = month < currentMonth;
  const recentItems = recent.data?.pages.flatMap((page) => page.data) ?? [];

  const income = summary.data?.income ?? 0;
  const expense = summary.data?.expense ?? 0;
  const recap = recapState(income, expense);
  const alert = recapAlert(income, expense);
  const recapFill =
    recap.level === "over"
      ? TONES.heroDanger
      : recap.level === "warn"
        ? TONES.heroWarning
        : TONES.lime;

  const dailyLimit =
    budgets.data?.find((budget) => budget.period === "daily")?.amount ??
    DEFAULT_DAILY_LIMIT;
  const spentToday =
    currentSummary.data?.daily.find(
      (entry) => entry.day === Number(today.slice(8, 10)),
    )?.amount ?? 0;
  const dailyBudget = budgetState(spentToday, dailyLimit);
  const dailyTone =
    dailyBudget.level === "over"
      ? {
          tileBg: TONES.dangerSoft,
          fg: TONES.danger,
          bar: TONES.danger,
          captionClass: "",
        }
      : dailyBudget.level === "warn"
        ? {
            tileBg: TONES.warningSoft,
            fg: TONES.warningStrong,
            bar: TONES.warning,
            captionClass: "",
          }
        : {
            tileBg: TONES.positiveSoft,
            fg: TONES.brand,
            bar: TONES.brand,
            captionClass: "text-muted-foreground",
          };

  function chooseType(next: FinanceTransactionType) {
    if (next === type) return;
    setType(next);
    setCategoryId("");
    setAmountError("");
    setFormError("");
  }

  async function save() {
    const value = Number(amount);
    if (!amount || !Number.isFinite(value) || value <= 0) {
      setAmountError("Masukkan nominal lebih dari 0 dulu ya.");
      return;
    }
    if (!isValidIsoDate(date)) {
      setFormError("Tanggal harus format YYYY-MM-DD, contoh 2026-12-15.");
      return;
    }
    if (!effectiveCategoryId) {
      setFormError("Kategori belum siap. Coba tunggu sebentar lalu simpan lagi.");
      return;
    }
    const fallbackNote = selectedCategory?.name ?? "Lainnya";
    try {
      await create.mutateAsync({
        categoryId: effectiveCategoryId,
        type,
        amount: value,
        note: note.trim() || fallbackNote,
        transactionDate: date,
        clientId: newClientId(),
      });
      setAmount("");
      setNote("");
      setAmountError("");
      setFormError("");
      show(
        `${type === "expense" ? "Pengeluaran" : "Pemasukan"} ${rupiah(value)} tersimpan.`,
      );
      if (month !== monthKeyOf(date)) setMonth(monthKeyOf(date));
    } catch (err) {
      setFormError(errorMessage(err));
    }
  }

  function refresh() {
    void Promise.all([
      summary.refetch(),
      currentSummary.refetch(),
      recent.refetch(),
      budgets.refetch(),
      categories.refetch(),
    ]);
  }

  const refreshing =
    summary.isRefetching ||
    currentSummary.isRefetching ||
    recent.isRefetching;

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
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={refresh} />
        }
      >
        <View className="flex-row items-center justify-between gap-3 pt-1">
          <View className="min-w-0 flex-1 gap-0.5">
            <Text
              numberOfLines={1}
              className="text-xl font-bold tracking-tight text-foreground"
            >
              Halo, {firstName}
            </Text>
            <Text className="text-xs font-medium text-muted-foreground">
              {dateLong(today)}
            </Text>
          </View>
          <View className="flex-row items-center gap-2">
            <View className="h-9 flex-row items-center gap-1.5 rounded-full border border-border bg-card px-3">
              <Icon as={CloudCheck} size={14} className="text-positive" />
              <Text className="text-[11px] font-semibold text-muted-foreground">
                Tersinkron
              </Text>
            </View>
            <View
              style={{ backgroundColor: TONES.ink }}
              className="size-10 items-center justify-center rounded-full"
            >
              <Text className="text-[15px] font-bold" style={{ color: TONES.lime }}>
                {initial}
              </Text>
            </View>
          </View>
        </View>

        <View
          className="overflow-hidden rounded-3xl p-5"
          style={{ backgroundColor: TONES.brand }}
          testID="recap-card"
        >
          <View
            pointerEvents="none"
            className="absolute -right-16 -top-20 size-48 rounded-full opacity-60"
            style={{ backgroundColor: TONES.panel }}
          />
          <View className="gap-4">
            <View className="flex-row items-center justify-between gap-2">
              <View className="flex-row items-center gap-2">
                <Icon as={Wallet} size={18} color={TONES.lime} />
                <Text
                  className="text-xs font-semibold tracking-wide"
                  style={{ color: TONES.mint }}
                >
                  Rekap bulanan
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
                  onPress={() => setMonth((value) => shiftMonth(value, -1))}
                  accessibilityRole="button"
                  accessibilityLabel="Lihat bulan sebelumnya"
                  testID="prev-month"
                  className="size-8 items-center justify-center rounded-full active:opacity-70"
                >
                  <Icon as={ChevronLeft} size={16} color={TONES.mint} />
                </Pressable>
                <Pressable
                  onPress={() => {
                    if (month !== currentMonth) setMonth(currentMonth);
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
                    if (canGoNext) setMonth((value) => shiftMonth(value, 1));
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

            {summary.data ? (
              <>
                <View className="gap-1">
                  <Text
                    className="text-sm font-medium"
                    style={{ color: TONES.mint }}
                  >
                    {recap.sisa < 0 ? "Kurang bulan ini" : "Sisa uang bulan ini"}
                  </Text>
                  <Text
                    testID="hero-amount"
                    className="text-[34px] font-bold leading-tight tracking-tight"
                    style={{ color: recap.sisa < 0 ? TONES.pink : TONES.lime }}
                  >
                    {rupiah(recap.sisa)}
                  </Text>
                </View>

                <View className="gap-2">
                  <ProgressBar
                    value={recap.pct}
                    color={recapFill}
                    trackColor={TONES.track}
                    height={10}
                  />
                  <View className="flex-row items-center justify-between gap-2">
                    <Text
                      className="text-xs font-medium"
                      style={{ color: TONES.mint }}
                    >
                      Terpakai {recap.pct}% dari pemasukan
                    </Text>
                    <StatusPill label={statusLabel(recap.level)} bg={recapFill} />
                  </View>
                </View>

                <View className="flex-row gap-3">
                  <View
                    className="flex-1 gap-1.5 rounded-2xl border p-3"
                    style={{
                      backgroundColor: TONES.panel,
                      borderColor: TONES.panelBorder,
                    }}
                  >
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
                      numberOfLines={1}
                      className="text-[15px] font-bold"
                      style={{ color: TONES.card }}
                    >
                      {rupiah(income)}
                    </Text>
                  </View>
                  <View
                    className="flex-1 gap-1.5 rounded-2xl border p-3"
                    style={{
                      backgroundColor: TONES.panel,
                      borderColor: TONES.panelBorder,
                    }}
                  >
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
                      numberOfLines={1}
                      className="text-[15px] font-bold"
                      style={{ color: TONES.card }}
                    >
                      {rupiah(expense)}
                    </Text>
                  </View>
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
                        alert.level === "over" ? TONES.danger : TONES.warningStrong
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
              <View className="items-start gap-2">
                <Text className="text-sm" style={{ color: TONES.mint }}>
                  {errorMessage(summary.error)}
                </Text>
                <Pressable
                  onPress={() => void summary.refetch()}
                  className="rounded-full px-3 py-1.5"
                  style={{ backgroundColor: TONES.lime }}
                >
                  <Text
                    className="text-xs font-bold"
                    style={{ color: TONES.ink }}
                  >
                    Coba lagi
                  </Text>
                </Pressable>
              </View>
            )}
          </View>
        </View>

        <AppCard>
          <View className="flex-row items-center justify-between gap-3">
            <SectionTitle>Catat Transaksi</SectionTitle>
            <View className="h-7 flex-row items-center gap-1 rounded-full bg-lime px-2.5">
              <Icon as={Zap} size={12} color={TONES.ink} />
              <Text className="text-[11px] font-bold text-ink">3 ketukan</Text>
            </View>
          </View>

          <TypeToggle value={type} onChange={chooseType} />

          <AmountField
            value={amount}
            onChange={(digits) => {
              setAmount(digits);
              if (amountError) setAmountError("");
            }}
            quickAmounts={QUICK_AMOUNTS[type]}
            error={amountError}
            testID="amount"
          />

          <View className="gap-2">
            <FieldLabel>Kategori</FieldLabel>
            {categories.isPending ? (
              <ActivityIndicator className="py-6 text-muted-foreground" />
            ) : categories.isError ? (
              <ErrorBanner message={errorMessage(categories.error)} />
            ) : (
              <CategoryPicker
                categories={typeCategories}
                value={effectiveCategoryId}
                onChange={setCategoryId}
                testIDPrefix="category"
              />
            )}
          </View>

          <View className="gap-2">
            <FieldLabel nativeID="note-label">Catatan (opsional)</FieldLabel>
            <FormInput
              testID="note"
              aria-labelledby="note-label"
              value={note}
              onChangeText={setNote}
              maxLength={60}
              placeholder="Contoh: nasi padang, bensin…"
            />
          </View>

          <DateField
            value={date}
            onChange={(next) => {
              setDate(next);
              if (formError) setFormError("");
            }}
            today={today}
            testID="date"
          />

          {formError ? <ErrorBanner message={formError} /> : null}

          <PrimaryButton
            label={type === "expense" ? "Simpan Pengeluaran" : "Simpan Pemasukan"}
            icon={Check}
            onPress={() => void save()}
            loading={create.isPending}
            disabled={create.isPending}
            testID="save-transaction"
          />

          <View className="flex-row items-center justify-center gap-1.5">
            <Icon as={Lock} size={12} className="text-muted-foreground" />
            <Text className="text-xs font-medium text-muted-foreground">
              Tersimpan otomatis di server
            </Text>
          </View>
        </AppCard>

        <AppCard className="flex-row items-center gap-3 p-4" testID="daily-budget-card">
          <View
            className="size-11 items-center justify-center rounded-xl"
            style={{ backgroundColor: dailyTone.tileBg }}
          >
            <Icon as={Gauge} size={20} color={dailyTone.fg} />
          </View>
          <View className="min-w-0 flex-1 gap-1.5">
            <View className="flex-row items-baseline justify-between gap-2">
              <Text className="text-sm font-bold text-foreground">
                Batas harian
              </Text>
              <Text
                testID="daily-budget-amount"
                className="text-xs font-semibold text-muted-foreground"
              >
                {rupiah(spentToday)} / {rupiah(dailyLimit)}
              </Text>
            </View>
            <ProgressBar value={dailyBudget.pct} color={dailyTone.bar} />
            <Text
              testID="daily-budget-caption"
              className={cn(
                "text-xs font-semibold",
                dailyTone.captionClass,
              )}
              style={
                dailyTone.captionClass ? undefined : { color: dailyTone.fg }
              }
            >
              {dailyLimitCaption(spentToday, dailyLimit)}
            </Text>
          </View>
        </AppCard>

        <AppCard>
          <View className="flex-row items-center justify-between gap-3">
            <SectionTitle>Transaksi Terbaru</SectionTitle>
            <Pressable
              onPress={() => router.push("/riwayat")}
              accessibilityRole="link"
              className="flex-row items-center gap-0.5 py-1 active:opacity-70"
            >
              <Text className="text-xs font-bold text-primary">Lihat semua</Text>
              <Icon as={ChevronRight} size={14} className="text-primary" />
            </Pressable>
          </View>
          {recent.isPending ? (
            <ActivityIndicator className="py-4 text-muted-foreground" />
          ) : recent.isError ? (
            <ErrorBanner message={errorMessage(recent.error)} />
          ) : (
            <TransactionList
              items={recentItems}
              today={today}
              onPress={setSelectedTx}
              emptyLabel="Belum ada transaksi. Yuk catat yang pertama!"
            />
          )}
        </AppCard>

        <Text className="text-center text-[11px] font-medium text-muted-foreground">
          CatatDuit · Tiga ketukan, boncos terhindar.
        </Text>
      </ScrollView>

      <Toast message={message} />
      {selectedTx ? (
        <TransactionSheet
          transaction={selectedTx}
          categories={categories.data ?? []}
          onClose={() => setSelectedTx(null)}
          onToast={show}
        />
      ) : null}
    </View>
  );
}
