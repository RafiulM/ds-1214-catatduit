import { Pressable, View } from "react-native";
import { Tabs } from "expo-router";
import { useColorScheme } from "nativewind";
import {
  ChartPie,
  History,
  NotebookPen,
  Settings,
  type LucideIcon,
} from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text } from "@/components/ui/text";
import { THEME } from "@/lib/theme";

// The four CatatDuit destinations. The tab bar floats above the content like
// the prototype's rounded bottom navigation, with a mint pill on the active
// destination.
const TABS: {
  name: string;
  label: string;
  icon: LucideIcon;
  testID: string;
}[] = [
  { name: "index", label: "Catat", icon: NotebookPen, testID: "tab-catat" },
  { name: "riwayat", label: "Riwayat", icon: History, testID: "tab-riwayat" },
  {
    name: "analisis",
    label: "Analisis",
    icon: ChartPie,
    testID: "tab-analisis",
  },
  {
    name: "pengaturan",
    label: "Pengaturan",
    icon: Settings,
    testID: "tab-pengaturan",
  },
];

function AppTabBar({
  current,
  onSelect,
}: {
  current: string;
  onSelect: (name: string) => void;
}) {
  const { colorScheme } = useColorScheme();
  const scheme = colorScheme === "dark" ? "dark" : "light";
  const theme = THEME[scheme];
  const insets = useSafeAreaInsets();
  const activeTint = scheme === "dark" ? "#CDFACE" : theme.primary;

  return (
    <View
      pointerEvents="box-none"
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: Math.max(insets.bottom, 16),
        paddingHorizontal: 16,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          gap: 4,
          padding: 6,
          borderRadius: 24,
          backgroundColor: theme.card,
          borderWidth: 1,
          borderColor: theme.border,
          elevation: 12,
          shadowColor: "#001F1F",
          shadowOpacity: 0.12,
          shadowRadius: 16,
          shadowOffset: { width: 0, height: 8 },
        }}
      >
        {TABS.map((tab) => {
          const active = current === tab.name;
          const tint = active ? activeTint : theme.mutedForeground;
          const IconComponent = tab.icon;
          return (
            <Pressable
              key={tab.name}
              onPress={() => onSelect(tab.name)}
              accessibilityRole="tab"
              accessibilityLabel={tab.label}
              accessibilityState={{ selected: active }}
              testID={tab.testID}
              style={{
                flex: 1,
                height: 54,
                alignItems: "center",
                justifyContent: "center",
                gap: 2,
                borderRadius: 18,
                backgroundColor: active ? theme.positiveSoft : "transparent",
              }}
            >
              <IconComponent size={21} color={tint} />
              <Text
                style={{
                  fontSize: 11,
                  fontWeight: active ? "700" : "600",
                  color: tint,
                }}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={({ state, navigateToTab }) => {
        const current = state.routes[state.index]?.name ?? "index";
        return (
          <AppTabBar
            current={current}
            onSelect={(name) => {
              const route = state.routes.find((item) => item.name === name);
              if (route && route.name !== current) navigateToTab(route.key);
            }}
          />
        );
      }}
    >
      {TABS.map((tab) => (
        <Tabs.Screen key={tab.name} name={tab.name} options={{ title: tab.label }} />
      ))}
    </Tabs>
  );
}
