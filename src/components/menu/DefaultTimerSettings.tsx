import { StyleSheet, Text } from "react-native";

import NativeTimeSetting from "@/src/components/menu/NativeTimeSetting";
import { SettingsItem, SettingsRow } from "@/src/components/menu/SettingsLayout";
import { Fonts } from "@/src/constants/theme";
import { useAppState } from "@/src/state/AppStateProvider";

export default function DefaultTimerSettings() {
  const { state, setDefaultTimerMinutes } = useAppState();

  if (!state) return null;

  return (
    <SettingsItem>
      <SettingsRow title="デフォルト時間">
        <NativeTimeSetting
          kind="duration"
          minutes={state.defaultTimerMinutes}
          onSave={setDefaultTimerMinutes}
        />
      </SettingsRow>
      <Text style={styles.description}>
        タイマー設定を開いたときの初期値
      </Text>
    </SettingsItem>
  );
}

const styles = StyleSheet.create({
  description: {
    color: "#BDCCE4",
    fontFamily: Fonts.regular,
    fontSize: 12,
    lineHeight: 18,
    paddingBottom: 4,
  },
});
