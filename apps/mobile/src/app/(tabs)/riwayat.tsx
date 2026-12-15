import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  ArrowDownLeft,
  ArrowUpRight,
  RotateCcw,
  Search,
  SearchX,
  X,
} from "lucide-react-native";
import type { FinanceTransactionType, TransactionDto } from "@starter/shared/types";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { errorMessage } from "@/lib/api/client";
import { cn } from "@/lib/utils";
import { FormInput } from "@/features/finance/components/form-input";
import {
  AppCard,
  ErrorBanner,
  FieldLabel,
  SectionTitle,
  SoftButton,
  Toast,
} from "@/features/finance/components/screen-parts";
import { TransactionList } from "@/features/finance/components/transaction-list";
import { TransactionSheet } from "@/features/finance/components/transaction-sheet";
import { categoryStyle, TONES } from "@/features/finance/constants";
import { isValidIsoDate, rupiah, todayIso } from "@/features/finance/format";
import type { TransactionFilters } from "@/features/finance/queries";
import { useCategories, useTransactions } from "@/features/finance/hooks";
import { useToastMessage } from "@/features/finance/use-toast-message";

type TypeFilter = "all" | FinanceTransactionType;

const TYPE_OPTIONS: { value: TypeFilter; label: string }[] = [
  { value: "all", label: "Semua" },
  { value: "expense", label: "Pengeluaran" },
  { value: "income", label: "Pemasukan" },
];

// Riwayat: cari, filter jenis/kategori/tanggal, lalu buka detail untuk edit
// atau hapus.
export default function RiwayatScreen() {
  const insets = useSafeAreaInsets();
  const today = todayIso();
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [catFilter, setCatFilter] = useState("all");
  const [fromInput, setFromInput] = useState("");
  const [toInput, setToInput] = useState("");
  const [selectedTx, setSelectedTx] = useState<TransactionDto | null>(null);
  const { message, show } = useToastMessage();

  useEffect(() => {
    const timer = setTimeout(() => setSearchQuery(searchInput), 350);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const fromValid = !fromInput || isValidIsoDate(fromInput);
  const toValid = !toInput || isValidIsoDate(toInput);
  let dateError = "";
  if (!fromValid || !toValid)
    dateError = "Format tanggal harus YYYY-MM-DD, contoh 2026-12-15.";
  else if (fromInput && toInput && fromInput > toInput)
    dateError = "Tanggal Dari harus sebelum tanggal Sampai.";
  const fromDate = !dateError && fromInput ? fromInput : undefined;
  const toDate = !dateError && toInput ? toInput : undefined;

  const filters: TransactionFilters = {
    search: searchQuery.trim() || undefined,
    type: typeFilter === "all" ? undefined : typeFilter,
    categoryId: catFilter === "all" ? undefined : catFilter,
    from: fromDate,
    to: toDate,
  };

  const categories = useCategories();
  const transactions = useTransactions(filters);
  const items = transactions.data?.pages.flatMap((page) => page.data) ?? [];
  const summary = transactions.data?.pages[0]?.meta.summary;
  const hasActiveFilter =
    Boolean(searchInput.trim()) ||
    typeFilter !== "all" ||
    catFilter !== "all" ||
    Boolean(fromInput) ||
    Boolean(toInput);

  function resetFilters() {
    setSearchInput("");
    setSearchQuery("");
    setTypeFilter("all");
    setCatFilter("all");
    setFromInput("");
    setToInput("");
  }

  function refresh() {
    void Promise.all([transactions.refetch(), categories.refetch()]);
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
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={transactions.isRefetching && !transactions.isFetchingNextPage}
            onRefresh={refresh}
          />
        }
      >
        <View className="gap-1 pt-1">
          <Text
            role="heading"
            aria-level={1}
            className="text-3xl font-bold tracking-tight text-foreground"
          >
            Riwayat
          </Text>
          <Text className="text-sm text-muted-foreground">
            Cari, filter, dan rapikan catatan uangmu.
          </Text>
        </View>

        <AppCard className="gap-3 p-4">
          <View className="h-12 flex-row items-center gap-2 rounded-2xl border-2 border-border bg-background px-3">
            <Icon as={Search} size={18} className="text-muted-foreground" />
            <TextInput
              testID="search-input"
              aria-label="Cari catatan atau kategori"
              value={searchInput}
              onChangeText={setSearchInput}
              placeholder="Cari catatan atau kategori…"
              placeholderTextColor="#7C918A"
              autoCapitalize="none"
              autoCorrect={false}
              className="flex-1 p-0 text-base text-foreground"
              style={{ paddingVertical: 0 }}
            />
            {searchInput ? (
              <Pressable
                onPress={() => {
                  setSearchInput("");
                  setSearchQuery("");
                }}
                accessibilityRole="button"
                accessibilityLabel="Hapus kata kunci"
                testID="clear-search"
                className="size-7 items-center justify-center rounded-full bg-muted active:bg-border"
              >
                <Icon as={X} size={14} className="text-muted-foreground" />
              </Pressable>
            ) : null}
          </View>

          <View
            className="flex-row gap-1 rounded-2xl border border-border bg-muted p-1"
            accessibilityRole="radiogroup"
            accessibilityLabel="Filter jenis transaksi"
          >
            {TYPE_OPTIONS.map((option) => {
              const active = typeFilter === option.value;
              return (
                <Pressable
                  key={option.value}
                  onPress={() => setTypeFilter(option.value)}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: active }}
                  testID={`filter-type-${option.value}`}
                  className={cn(
                    "h-10 flex-1 items-center justify-center rounded-xl border",
                    active
                      ? "border-border bg-card"
                      : "border-transparent bg-transparent",
                  )}
                >
                  <Text
                    numberOfLines={1}
                    className={cn(
                      "text-[13px] font-semibold",
                      active ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {option.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ marginHorizontal: -16 }}
            contentContainerStyle={{
              gap: 8,
              paddingHorizontal: 16,
              paddingVertical: 2,
            }}
          >
            <Pressable
              onPress={() => setCatFilter("all")}
              accessibilityRole="button"
              accessibilityState={{ selected: catFilter === "all" }}
              testID="filter-cat-all"
              className={cn(
                "h-9 flex-row items-center justify-center rounded-full border px-3 active:opacity-80",
                catFilter === "all"
                  ? "border-foreground bg-foreground"
                  : "border-border bg-card",
              )}
            >
              <Text
                className={cn(
                  "text-xs font-semibold",
                  catFilter === "all" ? "text-lime" : "text-muted-foreground",
                )}
              >
                Semua kategori
              </Text>
            </Pressable>
            {(categories.data ?? []).map((category) => {
              const active = catFilter === category.id;
              return (
                <Pressable
                  key={category.id}
                  onPress={() => setCatFilter(category.id)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  testID={`filter-cat-${category.name.toLowerCase()}`}
                  className={cn(
                    "h-9 flex-row items-center gap-1.5 rounded-full border px-3 active:opacity-80",
                    active
                      ? "border-foreground bg-foreground"
                      : "border-border bg-card",
                  )}
                >
                  <View
                    style={{
                      backgroundColor: categoryStyle(category.color).bar,
                    }}
                    className="size-2 rounded-full"
                  />
                  <Text
                    className={cn(
                      "text-xs font-semibold",
                      active ? "text-lime" : "text-muted-foreground",
                    )}
                  >
                    {category.name}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <View className="flex-row gap-2">
            <View className="flex-1 gap-1">
              <FieldLabel nativeID="from-label">Dari tanggal</FieldLabel>
              <FormInput
                testID="from-date"
                aria-labelledby="from-label"
                value={fromInput}
                onChangeText={(text) =>
                  setFromInput(text.replace(/[^0-9-]/g, "").slice(0, 10))
                }
                placeholder="YYYY-MM-DD"
                autoCapitalize="none"
                autoCorrect={false}
                maxLength={10}
                className="h-11 rounded-xl px-3 text-sm"
              />
            </View>
            <View className="flex-1 gap-1">
              <FieldLabel nativeID="to-label">Sampai tanggal</FieldLabel>
              <FormInput
                testID="to-date"
                aria-labelledby="to-label"
                value={toInput}
                onChangeText={(text) =>
                  setToInput(text.replace(/[^0-9-]/g, "").slice(0, 10))
                }
                placeholder="YYYY-MM-DD"
                autoCapitalize="none"
                autoCorrect={false}
                maxLength={10}
                className="h-11 rounded-xl px-3 text-sm"
              />
            </View>
          </View>
          {dateError ? (
            <Text role="alert" className="text-xs font-semibold text-destructive">
              {dateError}
            </Text>
          ) : null}

          {hasActiveFilter ? (
            <View className="flex-row items-center justify-between gap-2 border-t border-border pt-2">
              <Text
                testID="filter-status"
                className="flex-shrink text-xs font-semibold text-muted-foreground"
              >
                Menampilkan {items.length} dari {summary?.count ?? items.length}{" "}
                transaksi
              </Text>
              <SoftButton
                label="Reset filter"
                icon={RotateCcw}
                onPress={resetFilters}
                testID="reset-filters"
              />
            </View>
          ) : null}
        </AppCard>

        <View className="flex-row gap-3">
          <View className="flex-1 gap-2 rounded-2xl border border-border bg-card p-3">
            <View className="flex-row items-center gap-2">
              <View
                className="size-7 items-center justify-center rounded-lg"
                style={{ backgroundColor: TONES.dangerSoft }}
              >
                <Icon as={ArrowUpRight} size={14} color={TONES.danger} />
              </View>
              <Text className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                Pengeluaran
              </Text>
            </View>
            <Text
              testID="summary-expense"
              numberOfLines={1}
              className="text-lg font-bold text-foreground"
            >
              {rupiah(summary?.expense ?? 0)}
            </Text>
          </View>
          <View className="flex-1 gap-2 rounded-2xl border border-border bg-card p-3">
            <View className="flex-row items-center gap-2">
              <View
                className="size-7 items-center justify-center rounded-lg"
                style={{ backgroundColor: TONES.positiveSoft }}
              >
                <Icon as={ArrowDownLeft} size={14} color={TONES.brand} />
              </View>
              <Text className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                Pemasukan
              </Text>
            </View>
            <Text
              testID="summary-income"
              numberOfLines={1}
              className="text-lg font-bold text-positive"
            >
              {rupiah(summary?.income ?? 0)}
            </Text>
          </View>
        </View>

        <AppCard>
          <View className="flex-row items-center justify-between gap-3">
            <SectionTitle>Daftar Transaksi</SectionTitle>
            <Text className="text-xs font-semibold text-muted-foreground">
              {items.length} dari {summary?.count ?? items.length}
            </Text>
          </View>

          {transactions.isPending ? (
            <ActivityIndicator className="py-6 text-muted-foreground" />
          ) : transactions.isError ? (
            <View className="gap-3">
              <ErrorBanner message={errorMessage(transactions.error)} />
              <SoftButton
                label="Coba lagi"
                onPress={() => void transactions.refetch()}
              />
            </View>
          ) : items.length === 0 ? (
            <View className="items-center gap-3 py-6" testID="empty-state">
              <View className="size-14 items-center justify-center rounded-2xl bg-muted">
                <Icon as={SearchX} size={24} className="text-muted-foreground" />
              </View>
              <Text className="text-lg font-bold tracking-tight text-foreground">
                Nggak ketemu nih
              </Text>
              <Text className="text-center text-sm leading-6 text-muted-foreground">
                Coba ganti kata kunci atau hapus filter yang aktif.
              </Text>
              <SoftButton
                label="Reset filter"
                icon={RotateCcw}
                onPress={resetFilters}
                testID="reset-filters-empty"
              />
            </View>
          ) : (
            <>
              <TransactionList
                items={items}
                today={today}
                onPress={setSelectedTx}
              />
              {transactions.hasNextPage ? (
                <Pressable
                  onPress={() => {
                    if (!transactions.isFetchingNextPage)
                      void transactions.fetchNextPage();
                  }}
                  disabled={transactions.isFetchingNextPage}
                  accessibilityRole="button"
                  testID="load-more"
                  className="h-11 items-center justify-center rounded-full border border-border bg-background active:bg-muted"
                >
                  {transactions.isFetchingNextPage ? (
                    <ActivityIndicator className="text-muted-foreground" />
                  ) : (
                    <Text className="text-xs font-bold text-primary">
                      Muat lebih banyak
                    </Text>
                  )}
                </Pressable>
              ) : null}
            </>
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
