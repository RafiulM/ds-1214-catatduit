import { type ReactNode } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  View,
  type ViewProps,
} from "react-native";
import { CircleCheck, X, type LucideIcon } from "lucide-react-native";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

// Small building blocks shared by the CatatDuit screens.

export function AppCard({
  className,
  ...props
}: ViewProps & { className?: string }) {
  return (
    <View
      className={cn(
        "gap-4 rounded-3xl border border-border bg-card p-5",
        className,
      )}
      {...props}
    />
  );
}

export function SectionTitle({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Text
      role="heading"
      aria-level={2}
      className={cn(
        "text-xl font-bold tracking-tight text-foreground",
        className,
      )}
    >
      {children}
    </Text>
  );
}

export function FieldLabel({
  children,
  nativeID,
}: {
  children: ReactNode;
  nativeID?: string;
}) {
  return (
    <Text
      nativeID={nativeID}
      className="text-xs font-semibold text-muted-foreground"
    >
      {children}
    </Text>
  );
}

export function ProgressBar({
  value,
  color,
  trackColor,
  height = 8,
}: {
  value: number;
  color: string;
  trackColor?: string;
  height?: number;
}) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <View
      className={trackColor ? undefined : "bg-border"}
      style={{
        height,
        borderRadius: 999,
        overflow: "hidden",
        backgroundColor: trackColor,
      }}
    >
      <View
        style={{
          height: "100%",
          width: `${clamped}%`,
          borderRadius: 999,
          backgroundColor: color,
        }}
      />
    </View>
  );
}

export function StatusPill({
  label,
  bg,
  color = "#001F1F",
}: {
  label: string;
  bg: string;
  color?: string;
}) {
  return (
    <View
      style={{ backgroundColor: bg }}
      className="self-start rounded-full px-2 py-0.5"
    >
      <Text
        style={{ color }}
        className="text-[11px] font-bold tracking-wide"
      >
        {label}
      </Text>
    </View>
  );
}

export function SoftButton({
  label,
  icon,
  onPress,
  testID,
  className,
}: {
  label: string;
  icon?: LucideIcon;
  onPress: () => void;
  testID?: string;
  className?: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      testID={testID}
      accessibilityRole="button"
      className={cn(
        "h-9 flex-row items-center justify-center gap-1.5 rounded-full border border-border bg-card px-3 active:bg-muted",
        className,
      )}
    >
      {icon ? <Icon as={icon} size={14} className="text-primary" /> : null}
      <Text className="text-xs font-bold text-foreground">{label}</Text>
    </Pressable>
  );
}

export function PrimaryButton({
  label,
  icon,
  onPress,
  disabled,
  loading,
  testID,
  className,
}: {
  label: string;
  icon?: LucideIcon;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  testID?: string;
  className?: string;
}) {
  const blocked = Boolean(disabled || loading);
  return (
    <Pressable
      onPress={onPress}
      disabled={blocked}
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{ disabled: blocked, busy: Boolean(loading) }}
      className={cn(
        "h-14 w-full flex-row items-center justify-center gap-2 rounded-2xl bg-primary px-5 active:bg-brand-active",
        blocked && "opacity-60",
        className,
      )}
    >
      {loading ? (
        <ActivityIndicator className="text-primary-foreground" />
      ) : icon ? (
        <Icon as={icon} size={18} className="text-primary-foreground" />
      ) : null}
      <Text className="text-base font-bold tracking-wide text-primary-foreground">
        {label}
      </Text>
    </Pressable>
  );
}

export function DialogSheet({
  visible,
  onClose,
  title,
  eyebrow,
  leading,
  children,
  testID,
}: {
  visible: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  leading?: ReactNode;
  children: ReactNode;
  testID?: string;
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View className="flex-1 justify-end">
          <Pressable
            className="absolute inset-0 bg-black/55"
            onPress={onClose}
            accessibilityLabel="Tutup dialog"
          />
          <View
            testID={testID}
            className="max-h-[88%] w-full gap-4 rounded-t-3xl border-t border-border bg-card px-5 pb-8 pt-5"
          >
            <View className="flex-row items-start justify-between gap-3">
              <View className="min-w-0 flex-1 flex-row items-center gap-3">
                {leading}
                <View className="min-w-0 flex-1 gap-0.5">
                  {eyebrow ? (
                    <Text className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                      {eyebrow}
                    </Text>
                  ) : null}
                  <Text
                    role="heading"
                    aria-level={2}
                    numberOfLines={2}
                    className="text-xl font-bold tracking-tight text-foreground"
                  >
                    {title}
                  </Text>
                </View>
              </View>
              <Pressable
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel="Tutup dialog"
                className="size-9 items-center justify-center rounded-full bg-muted active:bg-border"
              >
                <Icon as={X} size={16} className="text-muted-foreground" />
              </Pressable>
            </View>
            <ScrollView
              style={{ flexShrink: 1 }}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ gap: 12, paddingBottom: 4 }}
            >
              {children}
            </ScrollView>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

export function Toast({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <View
      pointerEvents="none"
      className="absolute bottom-28 left-4 right-4 z-50 items-center"
      testID="toast"
    >
      <View className="max-w-full flex-row items-center gap-2 rounded-full bg-ink px-4 py-3">
        <Icon as={CircleCheck} size={18} className="text-lime" />
        <Text className="flex-shrink text-sm font-semibold text-white">
          {message}
        </Text>
      </View>
    </View>
  );
}

export function ErrorBanner({ message }: { message: string }) {
  return (
    <Text
      role="alert"
      className="rounded-xl border border-destructive/20 bg-destructive-soft p-3 text-sm leading-6 text-destructive"
    >
      {message}
    </Text>
  );
}
