import { useState } from "react";
import { Pressable, Share, View } from "react-native";
import { File, Paths } from "expo-file-system";
import * as Sharing from "expo-sharing";
import { Check, Download } from "lucide-react-native";
import type { BudgetDto } from "@starter/shared/types";
import { Text } from "@/components/ui/text";
import { authClient, refreshSession } from "@/lib/auth-client";
import { errorMessage } from "@/lib/api/client";
import { cn } from "@/lib/utils";
import { addDays, buildCsv, isValidIsoDate, rupiah } from "../format";
import { useExportTransactions, useUpsertBudget } from "../hooks";
import { AmountField } from "./amount-field";
import { FormInput } from "./form-input";
import {
  DialogSheet,
  ErrorBanner,
  FieldLabel,
  PrimaryButton,
} from "./screen-parts";

// The three Pengaturan dialogs. Each one is mounted only while open, so its
// local state starts fresh every time.

export function ProfileDialog({
  name,
  email,
  onClose,
  onSaved,
}: {
  name: string;
  email: string;
  onClose: () => void;
  onSaved: (message: string) => void;
}) {
  const [nameInput, setNameInput] = useState(name);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function save() {
    if (pending) return;
    const clean = nameInput.trim();
    if (clean.length < 2) {
      setError("Nama kamu belum diisi (minimal 2 huruf).");
      return;
    }
    setPending(true);
    setError("");
    try {
      const result = await authClient.updateUser({ name: clean });
      if (result.error) {
        setError(result.error.message || "Nama belum bisa disimpan. Coba lagi.");
        return;
      }
      refreshSession();
      onClose();
      onSaved("Profil diperbarui.");
    } catch {
      setError("Nggak bisa menghubungi server. Coba lagi sebentar lagi.");
    } finally {
      setPending(false);
    }
  }

  return (
    <DialogSheet
      visible
      onClose={onClose}
      title="Edit Profil"
      testID="profile-dialog"
    >
      <View className="gap-2">
        <FieldLabel nativeID="profile-name-label">Nama</FieldLabel>
        <FormInput
          testID="profile-name"
          aria-labelledby="profile-name-label"
          value={nameInput}
          onChangeText={(text) => {
            setNameInput(text);
            if (error) setError("");
          }}
          autoComplete="name"
          maxLength={100}
          placeholder="Nama kamu"
        />
      </View>
      <View className="gap-2">
        <FieldLabel nativeID="profile-email-label">Email</FieldLabel>
        <FormInput
          testID="profile-email"
          aria-labelledby="profile-email-label"
          value={email}
          editable={false}
          className="opacity-60"
        />
        <Text className="text-xs font-medium leading-5 text-muted-foreground">
          Email dipakai untuk masuk. Perubahan email belum tersedia di versi
          MVP ini.
        </Text>
      </View>
      {error ? <ErrorBanner message={error} /> : null}
      <View className="flex-row gap-2">
        <Pressable
          onPress={onClose}
          accessibilityRole="button"
          testID="profile-cancel"
          className="h-12 items-center justify-center rounded-2xl bg-muted px-4 active:bg-border"
        >
          <Text className="text-sm font-bold text-foreground">Batal</Text>
        </Pressable>
        <View className="flex-1">
          <PrimaryButton
            label={pending ? "Menyimpan…" : "Simpan"}
            icon={pending ? undefined : Check}
            loading={pending}
            disabled={pending}
            onPress={() => void save()}
            testID="profile-save"
            className="h-12"
          />
        </View>
      </View>
    </DialogSheet>
  );
}

export function LimitDialog({
  budgets,
  todayExpense,
  monthExpense,
  onClose,
  onSaved,
}: {
  budgets: BudgetDto[];
  todayExpense: number;
  monthExpense: number;
  onClose: () => void;
  onSaved: (message: string) => void;
}) {
  function limitFor(target: "daily" | "monthly") {
    return budgets.find((budget) => budget.period === target)?.amount ?? 0;
  }

  const [period, setPeriod] = useState<"daily" | "monthly">("daily");
  const [amount, setAmount] = useState(() => String(limitFor("daily")));
  const [error, setError] = useState("");
  const update = useUpsertBudget();

  function choosePeriod(next: "daily" | "monthly") {
    if (next === period) return;
    setPeriod(next);
    setAmount(String(limitFor(next)));
    setError("");
  }

  async function save() {
    const value = Number(amount);
    if (!amount || !Number.isFinite(value) || value <= 0) {
      setError("Masukkan nominal lebih dari 0 dulu ya.");
      return;
    }
    try {
      await update.mutateAsync({ period, amount: value });
      onClose();
      onSaved(
        `Batas ${period === "daily" ? "harian" : "bulanan"} diubah ke ${rupiah(value)}.`,
      );
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  const hint =
    period === "daily"
      ? `Pengeluaran hari ini ${rupiah(todayExpense)}. Batas berlaku tiap hari.`
      : `Pengeluaran bulan ini ${rupiah(monthExpense)}. Batas berlaku tiap bulan.`;

  return (
    <DialogSheet
      visible
      onClose={onClose}
      title="Atur Batas Pengeluaran"
      testID="limit-dialog"
    >
      <View className="gap-2">
        <FieldLabel>Periode</FieldLabel>
        <View
          className="flex-row gap-1 rounded-2xl border border-border bg-muted p-1"
          accessibilityRole="radiogroup"
          accessibilityLabel="Periode batas"
        >
          {(
            [
              { value: "daily", label: "Harian" },
              { value: "monthly", label: "Bulanan" },
            ] as const
          ).map((option) => {
            const active = period === option.value;
            return (
              <Pressable
                key={option.value}
                onPress={() => choosePeriod(option.value)}
                accessibilityRole="radio"
                accessibilityState={{ selected: active }}
                testID={`limit-period-${option.value}`}
                className={cn(
                  "h-10 flex-1 items-center justify-center rounded-xl border",
                  active
                    ? "border-border bg-card"
                    : "border-transparent bg-transparent",
                )}
              >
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
      </View>

      <View className="gap-2">
        <AmountField
          value={amount}
          onChange={(digits) => {
            setAmount(digits);
            if (error) setError("");
          }}
          error={error || undefined}
          testID="limit-amount"
        />
        <Text
          testID="limit-hint"
          className="text-xs font-medium leading-5 text-muted-foreground"
        >
          {hint}
        </Text>
      </View>

      <View className="flex-row gap-2">
        <Pressable
          onPress={onClose}
          accessibilityRole="button"
          testID="limit-cancel"
          className="h-12 items-center justify-center rounded-2xl bg-muted px-4 active:bg-border"
        >
          <Text className="text-sm font-bold text-foreground">Batal</Text>
        </Pressable>
        <View className="flex-1">
          <PrimaryButton
            label={update.isPending ? "Menyimpan…" : "Simpan"}
            icon={update.isPending ? undefined : Check}
            loading={update.isPending}
            disabled={update.isPending}
            onPress={() => void save()}
            testID="limit-save"
            className="h-12"
          />
        </View>
      </View>
    </DialogSheet>
  );
}

export function ExportDialog({
  today,
  onClose,
  onExported,
}: {
  today: string;
  onClose: () => void;
  onExported: (message: string) => void;
}) {
  const monthStart = `${today.slice(0, 7)}-01`;
  const [fromInput, setFromInput] = useState(monthStart);
  const [toInput, setToInput] = useState(today);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const datesValid =
    isValidIsoDate(fromInput) && isValidIsoDate(toInput) && fromInput <= toInput;
  const exportQuery = useExportTransactions(fromInput, toInput, datesValid);
  const items = exportQuery.data ?? [];
  const expense = items.reduce(
    (sum, item) => (item.type === "expense" ? sum + item.amount : sum),
    0,
  );
  const income = items.reduce(
    (sum, item) => (item.type === "income" ? sum + item.amount : sum),
    0,
  );

  let message = "";
  if (!isValidIsoDate(fromInput) || !isValidIsoDate(toInput))
    message = "Lengkapi tanggal Dari dan Sampai dengan format YYYY-MM-DD.";
  else if (fromInput > toInput)
    message = "Tanggal Dari harus sebelum tanggal Sampai.";
  else if (exportQuery.isSuccess && items.length === 0)
    message = "Nggak ada transaksi di rentang tanggal ini.";
  const ready = message === "" && exportQuery.isSuccess;

  const presets = [
    { id: "week", label: "7 hari terakhir", from: addDays(today, -6), to: today },
    { id: "month", label: "Bulan ini", from: monthStart, to: today },
  ];

  async function download() {
    if (!ready || pending) return;
    setPending(true);
    setError("");
    const fileName = `catatduit-${fromInput}_${toInput}.csv`;
    const csv = buildCsv(items);
    try {
      const canShare = await Sharing.isAvailableAsync();
      if (canShare) {
        const file = new File(Paths.cache, fileName);
        if (file.exists) file.delete();
        file.create();
        await file.write(csv);
        await Sharing.shareAsync(file.uri, {
          mimeType: "text/csv",
          dialogTitle: "Ekspor CSV CatatDuit",
          UTI: "public.comma-separated-values-text",
        });
      } else {
        await Share.share({ title: fileName, message: csv });
      }
      onClose();
      onExported(`${items.length} transaksi diekspor ke ${fileName}.`);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setPending(false);
    }
  }

  return (
    <DialogSheet
      visible
      onClose={onClose}
      title="Ekspor Data CSV"
      testID="export-dialog"
    >
      <Text className="text-sm leading-6 text-muted-foreground">
        Pilih rentang tanggal. File CSV berisi tanggal, jenis, kategori,
        catatan, dan nominal.
      </Text>

      <View className="flex-row flex-wrap gap-2">
        {presets.map((preset) => {
          const active = fromInput === preset.from && toInput === preset.to;
          return (
            <Pressable
              key={preset.id}
              onPress={() => {
                setFromInput(preset.from);
                setToInput(preset.to);
              }}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              testID={`export-preset-${preset.id}`}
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
                {preset.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View className="flex-row gap-2">
        <View className="flex-1 gap-1">
          <FieldLabel nativeID="export-from-label">Dari tanggal</FieldLabel>
          <FormInput
            testID="export-from"
            aria-labelledby="export-from-label"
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
          <FieldLabel nativeID="export-to-label">Sampai tanggal</FieldLabel>
          <FormInput
            testID="export-to"
            aria-labelledby="export-to-label"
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

      <View className="gap-2 rounded-2xl bg-muted p-3" testID="export-summary">
        <View className="flex-row items-center justify-between gap-2">
          <Text className="text-xs font-semibold text-muted-foreground">
            Jumlah transaksi
          </Text>
          <Text className="text-sm font-bold text-foreground">
            {exportQuery.isSuccess ? items.length : "…"}
          </Text>
        </View>
        <View className="flex-row items-center justify-between gap-2">
          <Text className="text-xs font-semibold text-muted-foreground">
            Total pengeluaran
          </Text>
          <Text className="text-sm font-bold text-foreground">
            {exportQuery.isSuccess ? rupiah(expense) : "…"}
          </Text>
        </View>
        <View className="flex-row items-center justify-between gap-2">
          <Text className="text-xs font-semibold text-muted-foreground">
            Total pemasukan
          </Text>
          <Text className="text-sm font-bold text-positive">
            {exportQuery.isSuccess ? rupiah(income) : "…"}
          </Text>
        </View>
      </View>

      {message ? (
        <Text
          role="status"
          className={cn(
            "text-xs font-semibold",
            exportQuery.isSuccess ? "text-muted-foreground" : "text-destructive",
          )}
        >
          {message}
        </Text>
      ) : null}
      {exportQuery.isError ? (
        <ErrorBanner message={errorMessage(exportQuery.error)} />
      ) : null}
      {error ? <ErrorBanner message={error} /> : null}

      <View className="flex-row gap-2">
        <Pressable
          onPress={onClose}
          accessibilityRole="button"
          testID="export-cancel"
          className="h-12 items-center justify-center rounded-2xl bg-muted px-4 active:bg-border"
        >
          <Text className="text-sm font-bold text-foreground">Batal</Text>
        </Pressable>
        <View className="flex-1">
          <PrimaryButton
            label={pending ? "Menyiapkan…" : "Unduh CSV"}
            icon={pending ? undefined : Download}
            loading={pending}
            disabled={!ready || pending}
            onPress={() => void download()}
            testID="export-download"
            className="h-12"
          />
        </View>
      </View>
    </DialogSheet>
  );
}
