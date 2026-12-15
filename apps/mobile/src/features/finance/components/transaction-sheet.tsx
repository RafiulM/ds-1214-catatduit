import { useState } from "react";
import { ActivityIndicator, Pressable, View } from "react-native";
import { Check, Pencil, Trash2, TriangleAlert } from "lucide-react-native";
import type { CategoryDto, TransactionDto } from "@starter/shared/types";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { errorMessage } from "@/lib/api/client";
import { cn } from "@/lib/utils";
import {
  dateLong,
  formatNumber,
  isValidIsoDate,
  rupiah,
  timeOf,
  todayIso,
} from "../format";
import { useDeleteTransaction, useUpdateTransaction } from "../hooks";
import { AmountField } from "./amount-field";
import { CategoryPicker, CategoryTile } from "./category-bits";
import { DateField } from "./date-field";
import { FormInput } from "./form-input";
import {
  DialogSheet,
  ErrorBanner,
  FieldLabel,
  PrimaryButton,
} from "./screen-parts";

type Mode = "detail" | "edit" | "confirm";

function InfoRow({
  label,
  value,
  last,
}: {
  label: string;
  value: string;
  last?: boolean;
}) {
  return (
    <View
      className={cn(
        "flex-row items-center justify-between gap-3 py-3",
        !last && "border-b border-border",
      )}
    >
      <Text className="text-xs font-semibold text-muted-foreground">{label}</Text>
      <Text className="flex-shrink text-right text-sm font-semibold text-foreground">
        {value}
      </Text>
    </View>
  );
}

// Detail, edit, and delete-confirmation for one transaction. Shared by the
// Catat home screen and the Riwayat history screen.
export function TransactionSheet({
  transaction,
  categories,
  onClose,
  onToast,
}: {
  transaction: TransactionDto;
  categories: CategoryDto[];
  onClose: () => void;
  onToast: (message: string) => void;
}) {
  const [mode, setMode] = useState<Mode>("detail");
  const [amount, setAmount] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [note, setNote] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");
  const update = useUpdateTransaction();
  const remove = useDeleteTransaction();
  const today = todayIso();
  const tx = transaction;
  const pending = update.isPending || remove.isPending;
  const categoriesForType = tx
    ? categories.filter((category) => category.type === tx.type)
    : [];

  function startEdit() {
    if (!tx) return;
    setAmount(String(tx.amount));
    setCategoryId(tx.category.id);
    setNote(tx.note);
    setDate(tx.transactionDate);
    setError("");
    setMode("edit");
  }

  async function saveEdit() {
    if (!tx) return;
    const value = Number(amount);
    if (!amount || value <= 0) {
      setError("Masukkan nominal lebih dari 0 dulu ya.");
      return;
    }
    if (!isValidIsoDate(date)) {
      setError("Tanggal harus format YYYY-MM-DD, contoh 2026-12-15.");
      return;
    }
    const category = categoriesForType.find((item) => item.id === categoryId);
    try {
      await update.mutateAsync({
        id: tx.id,
        input: {
          amount: value,
          categoryId: categoryId || tx.category.id,
          note: note.trim() || (category?.name ?? tx.category.name),
          transactionDate: date,
        },
      });
      onClose();
      onToast("Perubahan transaksi tersimpan.");
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  async function confirmDelete() {
    if (!tx) return;
    try {
      await remove.mutateAsync(tx.id);
      onClose();
      onToast(`Transaksi "${tx.note}" dihapus.`);
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  const header =
    mode === "detail" && tx
      ? {
          title: tx.note,
          eyebrow: "Detail Transaksi",
          leading: (
            <CategoryTile
              icon={tx.category.icon}
              color={tx.category.color}
              size={44}
            />
          ),
        }
      : mode === "edit"
        ? { title: "Edit Transaksi", eyebrow: undefined, leading: undefined }
        : {
            title: "Hapus transaksi ini?",
            eyebrow: undefined,
            leading: undefined,
          };

  return (
    <DialogSheet
      visible
      onClose={onClose}
      title={header.title}
      eyebrow={header.eyebrow}
      leading={header.leading}
      testID="transaction-sheet"
    >
      {tx && mode === "detail" ? (
        <>
          <View className="items-center gap-1 rounded-2xl bg-muted p-4">
            <Text className="text-xs font-semibold text-muted-foreground">
              {tx.type === "income" ? "Pemasukan" : "Pengeluaran"}
            </Text>
            <Text
              className={cn(
                "text-3xl font-bold",
                tx.type === "income" ? "text-positive" : "text-foreground",
              )}
            >
              {tx.type === "income" ? "+" : "\u2212"}Rp{formatNumber(tx.amount)}
            </Text>
          </View>
          <View>
            <InfoRow label="Kategori" value={tx.category.name} />
            <InfoRow label="Tanggal" value={dateLong(tx.transactionDate)} />
            <InfoRow label="Waktu input" value={timeOf(tx.createdAt)} last />
          </View>
          <View className="flex-row gap-2">
            <Pressable
              onPress={startEdit}
              accessibilityRole="button"
              testID="tx-edit"
              className="h-12 flex-1 flex-row items-center justify-center gap-2 rounded-2xl bg-primary active:bg-brand-active"
            >
              <Icon as={Pencil} size={16} className="text-primary-foreground" />
              <Text className="text-sm font-bold text-primary-foreground">
                Edit
              </Text>
            </Pressable>
            <Pressable
              onPress={() => {
                setError("");
                setMode("confirm");
              }}
              accessibilityRole="button"
              testID="tx-delete"
              className="h-12 flex-1 flex-row items-center justify-center gap-2 rounded-2xl bg-destructive-soft active:opacity-80"
            >
              <Icon as={Trash2} size={16} className="text-destructive" />
              <Text className="text-sm font-bold text-destructive">Hapus</Text>
            </Pressable>
          </View>
        </>
      ) : null}

      {tx && mode === "edit" ? (
        <>
          <AmountField
            value={amount}
            onChange={(digits) => {
              setAmount(digits);
              if (error) setError("");
            }}
            error={undefined}
            testID="edit-amount"
          />
          <View className="gap-2">
            <FieldLabel>Kategori</FieldLabel>
            <CategoryPicker
              categories={categoriesForType}
              value={categoryId}
              onChange={(id) => setCategoryId(id)}
              testIDPrefix="edit-category"
            />
          </View>
          <View className="gap-2">
            <FieldLabel nativeID="edit-note-label">Catatan</FieldLabel>
            <FormInput
              testID="edit-note"
              aria-labelledby="edit-note-label"
              value={note}
              onChangeText={setNote}
              maxLength={60}
              placeholder="Contoh: nasi padang, bensin…"
            />
          </View>
          <DateField
            value={date}
            onChange={setDate}
            today={today}
            testID="edit-date"
          />
          {error ? <ErrorBanner message={error} /> : null}
          <View className="flex-row gap-2">
            <Pressable
              onPress={() => {
                setError("");
                setMode("detail");
              }}
              accessibilityRole="button"
              testID="edit-cancel"
              className="h-12 items-center justify-center rounded-2xl bg-muted px-4 active:bg-border"
            >
              <Text className="text-sm font-bold text-foreground">Batal</Text>
            </Pressable>
            <View className="flex-1">
              <PrimaryButton
                label={pending ? "Menyimpan…" : "Simpan"}
                icon={pending ? undefined : Check}
                loading={update.isPending}
                disabled={pending}
                onPress={() => void saveEdit()}
                testID="edit-save"
                className="h-12"
              />
            </View>
          </View>
        </>
      ) : null}

      {tx && mode === "confirm" ? (
        <View className="items-center gap-3">
          <View className="size-14 items-center justify-center rounded-2xl bg-destructive-soft">
            <Icon as={TriangleAlert} size={24} className="text-destructive" />
          </View>
          <Text className="text-center text-sm leading-6 text-muted-foreground">
            &quot;{tx.note}&quot; sebesar {rupiah(tx.amount)} akan dihapus
            permanen dan nggak bisa dikembalikan.
          </Text>
          {error ? <ErrorBanner message={error} /> : null}
          <View className="w-full flex-row gap-2">
            <Pressable
              onPress={() => {
                setError("");
                setMode("detail");
              }}
              accessibilityRole="button"
              testID="delete-cancel"
              className="h-12 flex-1 items-center justify-center rounded-2xl bg-muted active:bg-border"
            >
              <Text className="text-sm font-bold text-foreground">Batal</Text>
            </Pressable>
            <Pressable
              onPress={() => void confirmDelete()}
              disabled={pending}
              accessibilityRole="button"
              testID="delete-confirm"
              className="h-12 flex-1 flex-row items-center justify-center gap-2 rounded-2xl bg-destructive active:opacity-90"
            >
              {remove.isPending ? (
                <ActivityIndicator className="text-destructive-foreground" />
              ) : (
                <Icon
                  as={Trash2}
                  size={16}
                  className="text-destructive-foreground"
                />
              )}
              <Text className="text-sm font-bold text-destructive-foreground">
                Ya, Hapus
              </Text>
            </Pressable>
          </View>
        </View>
      ) : null}
    </DialogSheet>
  );
}
