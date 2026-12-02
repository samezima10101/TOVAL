import { Pressable, StyleSheet, Text } from "react-native";

import { Fonts } from "@/src/constants/theme";
import type { AppState } from "@/src/domain/common/types";

export type DebugChange = {
  description: string;
  transform: (state: AppState) => AppState;
};

export function DebugAction({ title, onPress, disabled = false, compact = false }: {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  compact?: boolean;
}) {
  return <Pressable style={({ pressed }) => [debugStyles.action, compact && debugStyles.compactAction, pressed && debugStyles.pressed, disabled && debugStyles.disabled]}
    onPress={onPress} disabled={disabled} accessibilityRole="button" accessibilityState={{ disabled }}>
    <Text style={debugStyles.actionText}>{title}</Text>
  </Pressable>;
}

export const debugStyles = StyleSheet.create({
  content: { paddingVertical: 12, gap: 8 },
  text: { color: "#BDCCE4", fontFamily: Fonts.regular, fontSize: 12, lineHeight: 18 },
  value: { color: "#E1EAF9", fontFamily: Fonts.medium, fontSize: 15, lineHeight: 22 },
  action: { minHeight: 56, justifyContent: "center", paddingHorizontal: 16, paddingVertical: 12 },
  compactAction: { minHeight: 44, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: "rgba(185,205,233,0.25)", backgroundColor: "rgba(185,205,233,0.08)" },
  actionText: { color: "#FFFFFF", fontFamily: Fonts.medium, fontSize: 15, lineHeight: 22 },
  pressed: { backgroundColor: "rgba(185,205,233,0.14)" },
  disabled: { opacity: 0.4 },
});
