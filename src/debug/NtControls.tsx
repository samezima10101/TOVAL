import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

import { SettingsGroup, SettingsItem, SettingsRow } from "@/src/components/menu/SettingsLayout";
import { Fonts } from "@/src/constants/theme";
import type { AppState } from "@/src/domain/common/types";
import { DebugAction, debugStyles } from "./DebugControls";
import { adjustNt } from "./debugActions";

export default function NtControls({ state, disabled, onChange }: {
  state: AppState;
  disabled: boolean;
  onChange: (transform: (state: AppState) => AppState, message: string) => void;
}) {
  const [amount, setAmount] = useState("");
  const adjust = (direction: 1 | -1) => onChange((current) => adjustNt(current, amount, direction),
    `${amount.trim()} NTを${direction === 1 ? "追加" : "減算"}しました。`);

  return <SettingsGroup title="NT操作">
    <SettingsItem style={debugStyles.content}>
      <SettingsRow title="現在の残高"><Text style={[debugStyles.value, styles.balance]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>{state.totalNt.toLocaleString("ja-JP")} NT</Text></SettingsRow>
      <TextInput style={styles.input} value={amount} onChangeText={setAmount} inputMode="numeric" maxLength={16}
        placeholder="増減するNT（正の整数）" placeholderTextColor="#C0C9D0" accessibilityLabel="増減するNT" editable={!disabled} />
      <View style={styles.actions}>
        <DebugAction title="追加" onPress={() => adjust(1)} disabled={disabled} compact />
        <DebugAction title="減算" onPress={() => adjust(-1)} disabled={disabled} compact />
      </View>
      <Text style={debugStyles.text}>NT残高だけを変更します。ストーリーの進捗は変わりません。</Text>
    </SettingsItem>
  </SettingsGroup>;
}

const styles = StyleSheet.create({
  balance: { maxWidth: "65%", flexShrink: 1, textAlign: "right" },
  input: { minHeight: 44, borderWidth: 1, borderColor: "rgba(185,205,233,0.18)", backgroundColor: "rgba(185,205,233,0.06)", paddingHorizontal: 10, paddingVertical: 6, color: "#FFFFFF", fontFamily: Fonts.regular, fontSize: 15, textAlign: "left" },
  actions: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
});
