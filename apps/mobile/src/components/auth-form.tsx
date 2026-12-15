import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
} from "react-native";
import { Link } from "expo-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Text } from "@/components/ui/text";
import { authClient } from "@/lib/auth-client";

// pnpm test:e2e sets EXPO_PUBLIC_E2E. iOS answers a secure password field
// with strong-password and save-password sheets, system UI that Maestro cannot
// dismiss, so test runs use a plain field. Every other build is unchanged.
const e2e = process.env.EXPO_PUBLIC_E2E === "1";

// Sign-in and sign-up. On success the session updates and the root layout's
// guards move the user into the app; no navigation happens here.
export function AuthForm({ mode }: { mode: "sign-in" | "sign-up" }) {
  const signingUp = mode === "sign-up";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function submit() {
    if (pending) return;
    setPending(true);
    setError("");
    try {
      const credentials = { email: email.trim(), password };
      const result = signingUp
        ? await authClient.signUp.email({ ...credentials, name: name.trim() })
        : await authClient.signIn.email(credentials);
      if (result.error)
        setError(
          signingUp
            ? result.error.message || "Akun belum bisa dibuat. Coba lagi ya."
            : "Email atau kata sandi belum cocok. Coba periksa lagi ya.",
        );
    } catch {
      setError("Nggak bisa menghubungi server. Periksa koneksi lalu coba lagi.");
    } finally {
      setPending(false);
    }
  }

  const incomplete =
    !email.trim() || password.length < 8 || (signingUp && !name.trim());

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-background"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerClassName="flex-grow justify-center gap-8 p-6"
        keyboardShouldPersistTaps="handled"
      >
        <View className="gap-3">
          <View className="h-7 flex-row items-center gap-1 self-start rounded-full bg-lime px-3">
            <Text className="text-xs font-bold text-ink">CatatDuit</Text>
          </View>
          <Text className="text-3xl font-bold tracking-tight">
            {signingUp ? "Buat akun CatatDuit" : "Masuk ke CatatDuit"}
          </Text>
          <Text className="text-base leading-7 text-muted-foreground">
            {signingUp
              ? "Satu langkah kecil, lalu catat pengeluaran pertamamu dalam tiga ketukan."
              : "Masuk untuk lanjut mencatat pengeluaran dan pemasukanmu."}
          </Text>
        </View>
        <View className="gap-5" aria-busy={pending}>
          {signingUp && (
            <View className="gap-2">
              <Label nativeID="name-label">Nama</Label>
              <Input
                aria-labelledby="name-label"
                testID="name"
                value={name}
                onChangeText={setName}
                autoComplete="name"
                textContentType="name"
                placeholder="Nama kamu"
                maxLength={100}
                editable={!pending}
              />
            </View>
          )}
          <View className="gap-2">
            <Label nativeID="email-label">Email</Label>
            <Input
              aria-labelledby="email-label"
              testID="email"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              textContentType="emailAddress"
              placeholder="kamu@email.com"
              maxLength={254}
              editable={!pending}
            />
          </View>
          <View className="gap-2">
            <Label nativeID="password-label">Kata sandi</Label>
            <Input
              aria-labelledby="password-label"
              testID="password"
              value={password}
              onChangeText={setPassword}
              {...(e2e
                ? { autoCapitalize: "none", autoComplete: "off" }
                : {
                    secureTextEntry: true,
                    textContentType: signingUp ? "newPassword" : "password",
                    autoComplete: signingUp
                      ? "new-password"
                      : "current-password",
                  })}
              maxLength={128}
              editable={!pending}
              onSubmitEditing={incomplete ? undefined : submit}
            />
            {signingUp && (
              <Text className="text-sm text-muted-foreground">
                Minimal 8 karakter.
              </Text>
            )}
          </View>
          {error ? (
            <Text
              role="alert"
              className="rounded-lg border border-destructive/20 bg-destructive-soft p-3 text-sm leading-6 text-destructive"
            >
              {error}
            </Text>
          ) : null}
          <Button
            size="lg"
            onPress={submit}
            disabled={pending || incomplete}
            testID={signingUp ? "submit-sign-up" : "submit-sign-in"}
          >
            {pending ? (
              <ActivityIndicator className="text-primary-foreground" />
            ) : null}
            <Text>
              {pending
                ? "Tunggu sebentar…"
                : signingUp
                  ? "Buat akun"
                  : "Masuk"}
            </Text>
          </Button>
        </View>
        <View className="flex-row justify-center gap-1">
          <Text className="text-sm text-muted-foreground">
            {signingUp ? "Sudah punya akun?" : "Belum punya akun?"}
          </Text>
          <Link
            href={signingUp ? "/sign-in" : "/sign-up"}
            replace
            testID={signingUp ? "link-sign-in" : "link-sign-up"}
          >
            <Text className="text-sm font-medium underline">
              {signingUp ? "Masuk" : "Buat akun"}
            </Text>
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
