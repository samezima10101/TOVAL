import { Pressable, StyleSheet, Text, View } from "react-native";

import { SettingsItem } from "@/src/components/menu/SettingsLayout";
import { Fonts } from "@/src/constants/theme";

type SettingsActionProps = {
  title: string;
  onPress: () => void;
  busy?: boolean;
  accessibilityLabel?: string;
};

export default function SettingsAction({
  title, onPress, busy = false, accessibilityLabel,
}: SettingsActionProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={busy}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityState={{ disabled: busy, busy }}
      style={({ pressed }) => [pressed && styles.pressed, busy && styles.busy]}
    >
      <SettingsItem>
        <View style={styles.row}>
          <Text style={styles.title}>{title}</Text>
        </View>
      </SettingsItem>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", minHeight: 44 },
  title: { flex: 1, color: "#FFFFFF", fontFamily: Fonts.medium, fontSize: 15, lineHeight: 22 },
  pressed: { backgroundColor: "rgba(185,205,233,0.14)" },
  busy: { opacity: 0.5 },
});
