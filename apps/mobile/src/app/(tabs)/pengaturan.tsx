import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  CalendarDays,
  CloudCheck,
  Download,
  Gauge,
  LogOut,
  Pencil,
  SlidersHorizontal,
} from "lucide-react-native";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { authClient } from "@/lib/auth-client";
import { errorMessage } from "@/lib/api/client";
import { cn } from "@/lib/utils";
import {
  AppCard,
  ErrorBanner,
  PrimaryButton,
  ProgressBar,
  SectionTitle,
  SoftButton,
  Toast,
} from "@/features/finance/components/screen-parts";
import {
  ExportDialog,
  LimitDialog,
  ProfileDialog,
} from "@/features/finance/components/settings-dialogs";
import { TONES } from "@/features/finance/constants";
import {
  budgetState,
  dailyLimitCaption,
  monthlyLimitCaption,
  monthKeyOf,
  rupiah,
  todayIso,
} from "@/features/finance/format";
import {
  useBudgets,
  useMonthSummary,
  usePreferences,
  useUpdatePreferences,
} from "@/features/finance/hooks";
import { useToastMessage } from "@/features/finance/use-toast-message";

const DEFAULT_DAILY_LIMIT = 150_000;
const DEFAULT_MONTHLY_LIMIT = 5_500_000;

function limitTone(level: "safe" | "warn" | "over") {
  if (level === "over")
    return {
      tileBg: TONES.dangerSoft,
      fg: TONES.danger,
      bar: TONES.danger,
      captionClass: "",
    };
  if (level === "warn")
    return {
      tileBg: TONES.warningSoft,
      fg: TONES.warningStrong,
      bar: TONES.warning,
      captionClass: "",
    };
  return {
    tileBg: TONES.positiveSoft,
    fg: TONES.brand,
    bar: TONES.brand,
    captionClass: "text-muted-foreground",
  };
}

// Pengaturan: profil, batas pengeluaran + pengingat, ekspor CSV, info, keluar.
export default function PengaturanScreen() {
  const insets = useSafeAreaInsets();
  const today = todayIso();
  const currentMonth = monthKeyOf(today);
  const { data: session } = authClient.useSession();
  const [profileOpen, setProfileOpen] = useState(false);
  const [limitOpen, setLimitOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const { message, show } = useToastMessage();

  const budgets = useBudgets();
  const preferences = usePreferences();
  const summary = useMonthSummary(currentMonth);
  const updatePreferences = useUpdatePreferences();

  const name = session?.user.name?.trim() || "Pengguna";
  const email = session?.user.email ?? "";
  const initial = (name.charAt(0) || "C").toUpperCase();

  const todayExpense =
    summary.data?.daily.find(
      (entry) => entry.day === Number(today.slice(8, 10)),
    )?.amount ?? 0;
  const monthExpense = summary.data?.expense ?? 0;

  const dailyLimit =
    budgets.data?.find((budget) => budget.period === "daily")?.amount ??
    DEFAULT_DAILY_LIMIT;
  const monthlyLimit =
    budgets.data?.find((budget) => budget.period === "monthly")?.amount ??
    DEFAULT_MONTHLY_LIMIT;

  const daily = budgetState(todayExpense, dailyLimit);
  const dailyTone = limitTone(daily.level);
  const monthly = budgetState(monthExpense, monthlyLimit);
  const monthlyTone = limitTone(monthly.level);
  const reminderOn = preferences.data?.reminderEnabled ?? true;

  async function toggleReminder() {
    const next = !reminderOn;
    try {
      await updatePreferences.mutateAsync({ reminderEnabled: next });
      show(next ? "Pengingat batas diaktifkan." : "Pengingat batas dimatikan.");
    } catch (err) {
      show(errorMessage(err));
    }
  }

  async function signOut() {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await authClient.signOut();
    } finally {
      setSigningOut(false);
    }
  }

  function refresh() {
    void Promise.all([
      budgets.refetch(),
      preferences.refetch(),
      summary.refetch(),
    ]);
  }

  const refreshing = budgets.isRefetching || summary.isRefetching;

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
          <RefreshControl refreshing={refreshing} onRefresh={refresh} />
        }
      >
        <View className="gap-1 pt-1">
          <Text
            role="heading"
            aria-level={1}
            className="text-3xl font-bold tracking-tight text-foreground"
          >
            Pengaturan
          </Text>
          <Text className="text-sm text-muted-foreground">
            Atur profil, batas belanja, dan datamu.
          </Text>
        </View>

        <AppCard>
          <View className="flex-row items-center justify-between gap-3">
            <Text className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
              Profil
            </Text>
            <SoftButton
              label="Edit Profil"
              icon={Pencil}
              onPress={() => setProfileOpen(true)}
              testID="open-profile"
            />
          </View>
          <View className="flex-row items-center gap-3">
            <View
              style={{ backgroundColor: TONES.ink }}
              className="size-14 items-center justify-center rounded-full"
            >
              <Text className="text-xl font-bold" style={{ color: TONES.lime }}>
                {initial}
              </Text>
            </View>
            <View className="min-w-0 flex-1 gap-0.5">
              <Text
                testID="profile-name"
                numberOfLines={1}
                className="text-xl font-bold tracking-tight text-foreground"
              >
                {name}
              </Text>
              <Text
                testID="profile-email"
                numberOfLines={1}
                className="text-sm text-muted-foreground"
              >
                {email}
              </Text>
              <View className="mt-1 flex-row items-center gap-1">
                <Icon as={CloudCheck} size={13} className="text-positive" />
                <Text className="text-[11px] font-semibold text-positive">
                  Tersimpan di server
                </Text>
              </View>
            </View>
          </View>
        </AppCard>

        <AppCard>
          <View className="flex-row items-center justify-between gap-3">
            <SectionTitle>Batas Pengeluaran</SectionTitle>
            <SoftButton
              label="Atur"
              icon={SlidersHorizontal}
              onPress={() => setLimitOpen(true)}
              testID="open-limits"
            />
          </View>

          {budgets.isPending || summary.isPending ? (
            <ActivityIndicator className="py-4 text-muted-foreground" />
          ) : budgets.isError || summary.isError ? (
            <ErrorBanner
              message={errorMessage(budgets.error ?? summary.error)}
            />
          ) : (
            <>
              <View
                testID="daily-limit-panel"
                className="gap-2 rounded-2xl border border-border bg-background p-3"
              >
                <View className="flex-row flex-wrap items-center justify-between gap-x-2 gap-y-1">
                  <View className="flex-row items-center gap-1.5">
                    <Icon as={Gauge} size={15} className="text-positive" />
                    <Text className="text-sm font-bold text-foreground">
                      Batas harian
                    </Text>
                  </View>
                  <Text
                    testID="daily-limit-amount"
                    className="ml-auto text-[11px] font-bold text-muted-foreground"
                  >
                    {rupiah(todayExpense)} / {rupiah(dailyLimit)}
                  </Text>
                </View>
                <ProgressBar value={daily.pct} color={dailyTone.bar} />
                <Text
                  testID="daily-limit-caption"
                  className={cn("text-xs font-semibold", dailyTone.captionClass)}
                  style={
                    dailyTone.captionClass ? undefined : { color: dailyTone.fg }
                  }
                >
                  {dailyLimitCaption(todayExpense, dailyLimit)}
                </Text>
              </View>

              <View
                testID="monthly-limit-panel"
                className="gap-2 rounded-2xl border border-border bg-background p-3"
              >
                <View className="flex-row flex-wrap items-center justify-between gap-x-2 gap-y-1">
                  <View className="flex-row items-center gap-1.5">
                    <Icon as={CalendarDays} size={15} className="text-positive" />
                    <Text className="text-sm font-bold text-foreground">
                      Batas bulanan
                    </Text>
                  </View>
                  <Text
                    testID="monthly-limit-amount"
                    className="ml-auto text-[11px] font-bold text-muted-foreground"
                  >
                    {rupiah(monthExpense)} / {rupiah(monthlyLimit)}
                  </Text>
                </View>
                <ProgressBar value={monthly.pct} color={monthlyTone.bar} />
                <Text
                  testID="monthly-limit-caption"
                  className={cn(
                    "text-xs font-semibold",
                    monthlyTone.captionClass,
                  )}
                  style={
                    monthlyTone.captionClass
                      ? undefined
                      : { color: monthlyTone.fg }
                  }
                >
                  {monthlyLimitCaption(monthExpense, monthlyLimit)}
                </Text>
              </View>

              <View className="flex-row items-center justify-between gap-3 border-t border-border pt-3">
                <View className="min-w-0 flex-1 gap-0.5">
                  <Text
                    nativeID="reminder-label"
                    className="text-sm font-bold text-foreground"
                  >
                    Pengingat batas
                  </Text>
                  <Text className="text-xs font-medium leading-5 text-muted-foreground">
                    Ingatkan aku saat pemakaian hampir 80%.
                  </Text>
                </View>
                <Pressable
                  onPress={() => void toggleReminder()}
                  accessibilityRole="switch"
                  accessibilityState={{ checked: reminderOn }}
                  accessibilityLabel="Pengingat batas pengeluaran"
                  testID="reminder-switch"
                  className={cn(
                    "h-[30px] w-[52px] justify-center rounded-full px-[3px]",
                    reminderOn ? "bg-primary" : "bg-border",
                  )}
                >
                  <View
                    className="size-6 rounded-full bg-white"
                    style={{ marginLeft: reminderOn ? 22 : 0 }}
                  />
                </Pressable>
              </View>
            </>
          )}
        </AppCard>

        <AppCard>
          <View className="flex-row items-center gap-3">
            <View
              className="size-11 items-center justify-center rounded-xl"
              style={{ backgroundColor: "#67E2EB" }}
            >
              <Icon as={Download} size={20} color={TONES.ink} />
            </View>
            <View className="min-w-0 flex-1 gap-0.5">
              <SectionTitle>Ekspor Data</SectionTitle>
              <Text className="text-sm text-muted-foreground">
                Unduh catatan keuanganmu dalam format CSV.
              </Text>
            </View>
          </View>
          <PrimaryButton
            label="Ekspor CSV"
            icon={Download}
            onPress={() => setExportOpen(true)}
            testID="open-export"
          />
        </AppCard>

        <AppCard>
          <SectionTitle>Info Aplikasi</SectionTitle>
          {[
            { label: "Versi aplikasi", value: "1.0.0 (MVP)" },
            { label: "Mata uang", value: "Rupiah (IDR)" },
            { label: "Bahasa", value: "Indonesia" },
          ].map((row, index, rows) => (
            <View
              key={row.label}
              className={cn(
                "flex-row items-center justify-between gap-3 py-3",
                index < rows.length - 1 && "border-b border-border",
              )}
            >
              <Text className="text-xs font-semibold text-muted-foreground">
                {row.label}
              </Text>
              <Text className="text-sm font-semibold text-foreground">
                {row.value}
              </Text>
            </View>
          ))}
        </AppCard>

        <Pressable
          onPress={() => void signOut()}
          disabled={signingOut}
          accessibilityRole="button"
          testID="sign-out"
          accessibilityLabel="Keluar"
          className={cn(
            "h-12 flex-row items-center justify-center gap-2 rounded-2xl border border-border bg-card active:bg-muted",
            signingOut && "opacity-60",
          )}
        >
          <Icon as={LogOut} size={16} className="text-destructive" />
          <Text className="text-sm font-bold text-destructive">
            {signingOut ? "Keluar…" : "Keluar dari akun"}
          </Text>
        </Pressable>

        <Text className="text-center text-[11px] font-medium text-muted-foreground">
          CatatDuit · Tiga ketukan, boncos terhindar.
        </Text>
      </ScrollView>

      <Toast message={message} />
      {profileOpen ? (
        <ProfileDialog
          name={name}
          email={email}
          onClose={() => setProfileOpen(false)}
          onSaved={show}
        />
      ) : null}
      {limitOpen ? (
        <LimitDialog
          budgets={budgets.data ?? []}
          todayExpense={todayExpense}
          monthExpense={monthExpense}
          onClose={() => setLimitOpen(false)}
          onSaved={show}
        />
      ) : null}
      {exportOpen ? (
        <ExportDialog
          today={today}
          onClose={() => setExportOpen(false)}
          onExported={show}
        />
      ) : null}
    </View>
  );
}
