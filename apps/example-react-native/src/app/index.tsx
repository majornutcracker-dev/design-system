import {
  createTheme,
  type ThemeMode,
} from "@majornutcracker/design-system-core";
import {
  Button,
  VERSION,
  CORE_VERSION,
} from "@majornutcracker/design-system-react-native";
import { useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  type TextStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const [mode, setMode] = useState<ThemeMode>("light");
  const theme = useMemo(() => createTheme({ mode }), [mode]);

  const titleStyle: TextStyle = {
    color: theme.color.onBackground,
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.semibold as TextStyle["fontWeight"],
  };

  const subtitleStyle: TextStyle = {
    color: theme.color.onSurfaceVariant,
    fontSize: theme.typography.fontSize.md,
  };

  const metaStyle: TextStyle = {
    color: theme.color.onSurfaceVariant,
    fontSize: theme.typography.fontSize.sm,
  };

  const sectionTitleStyle: TextStyle = {
    color: theme.color.onBackground,
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.medium as TextStyle["fontWeight"],
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: theme.color.background }]}
    >
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { padding: theme.spacing.lg, gap: theme.spacing.lg },
        ]}
      >
        <View style={{ gap: theme.spacing.sm }}>
          <Text style={titleStyle}>Design System React Native</Text>
          <Text style={subtitleStyle}>
            Example app for @majornutcracker/design-system-react-native
          </Text>
          <Text style={metaStyle}>
            {`react-native ${VERSION} · core ${CORE_VERSION}`}
          </Text>
        </View>

        <Button
          theme={theme}
          variant="secondary"
          onPress={() =>
            setMode((current) => (current === "light" ? "dark" : "light"))
          }
        >
          {`Toggle ${mode === "light" ? "dark" : "light"} mode`}
        </Button>

        <View style={{ gap: theme.spacing.md }}>
          <Text style={sectionTitleStyle}>Button variants</Text>
          <View style={styles.row}>
            <Button theme={theme} variant="primary">
              Primary
            </Button>
            <Button theme={theme} variant="secondary">
              Secondary
            </Button>
            <Button theme={theme} variant="ghost">
              Ghost
            </Button>
            <Button theme={theme} variant="primary" disabled>
              Disabled
            </Button>
          </View>
        </View>

        <View style={{ gap: theme.spacing.md }}>
          <Text style={sectionTitleStyle}>Button sizes</Text>
          <View style={styles.row}>
            <Button theme={theme} size="sm">
              Small
            </Button>
            <Button theme={theme} size="md">
              Medium
            </Button>
            <Button theme={theme} size="lg">
              Large
            </Button>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 12,
  },
});
