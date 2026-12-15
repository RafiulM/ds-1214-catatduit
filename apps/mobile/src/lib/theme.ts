import { DarkTheme, DefaultTheme, type Theme } from "expo-router";

// Navigation chrome (headers, tab bar) cannot read CSS variables, so these
// mirror the tokens in src/global.css. Keep them in sync.
export const THEME = {
  light: {
    background: "hsl(40 23% 97%)",
    foreground: "hsl(180 100% 6%)",
    card: "hsl(0 0% 100%)",
    primary: "hsl(160 92% 21%)",
    primaryForeground: "hsl(121 82% 89%)",
    positive: "hsl(160 92% 21%)",
    positiveSoft: "hsl(148 71% 86%)",
    destructive: "hsl(356 67% 43%)",
    border: "hsl(36 20% 90%)",
    mutedForeground: "hsl(180 9% 30%)",
    lime: "#D0FF64",
    ink: "#001F1F",
  },
  dark: {
    background: "hsl(160 46% 5%)",
    foreground: "hsl(147 35% 94%)",
    card: "hsl(159 40% 8%)",
    primary: "hsl(157 83% 26%)",
    primaryForeground: "hsl(121 82% 89%)",
    positive: "hsl(149 65% 69%)",
    positiveSoft: "hsl(158 53% 15%)",
    destructive: "hsl(0 100% 77%)",
    border: "hsl(157 28% 16%)",
    mutedForeground: "hsl(155 14% 70%)",
    lime: "#D0FF64",
    ink: "#001F1F",
  },
};

export const NAV_THEME: Record<"light" | "dark", Theme> = {
  light: {
    ...DefaultTheme,
    colors: {
      background: THEME.light.background,
      border: THEME.light.border,
      card: THEME.light.card,
      notification: THEME.light.destructive,
      primary: THEME.light.primary,
      text: THEME.light.foreground,
    },
  },
  dark: {
    ...DarkTheme,
    colors: {
      background: THEME.dark.background,
      border: THEME.dark.border,
      card: THEME.dark.card,
      notification: THEME.dark.destructive,
      primary: THEME.dark.primary,
      text: THEME.dark.foreground,
    },
  },
};
