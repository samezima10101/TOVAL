import type { ReactNode } from "react";
import { StyleSheet, Text, View, type TextProps } from "react-native";

import FileTextboxBackground from "@/src/components/common/FileTextboxBackground";
import { Fonts } from "@/src/constants/theme";

export function SettingsGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.group}>
      <Text style={styles.groupTitle} accessibilityRole="header">{title}</Text>
      <View style={styles.groupPanel}>
        <FileTextboxBackground shape="rectangle" fillColor="rgba(11,25,58,0.72)"
          gradientOpacity={0.08} strokeOpacity={0.25} />
        {children}
      </View>
    </View>
  );
}

export function SettingsItem({ children }: { children: ReactNode }) {
  return <View style={styles.item}>{children}</View>;
}

export function SettingsDivider() {
  return <View style={styles.divider} />;
}

export function SettingsCard({ children }: { children: ReactNode }) {
  return (
    <View style={styles.panel}>
      <FileTextboxBackground shape="rectangle" />
      {children}
    </View>
  );
}

export function SettingsTitle({ style, ...props }: TextProps) {
  return (
    <Text
      accessibilityRole="header"
      {...props}
      style={[styles.sectionTitle, style]}
    />
  );
}

export function SettingsRow({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <View style={styles.settingRow}>
      <SettingsTitle
        style={styles.rowTitle}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.7}
        maxFontSizeMultiplier={1.2}
      >
        {title}
      </SettingsTitle>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { color: "#FFFFFF", fontFamily: Fonts.bold, fontSize: 18 },
  settingRow: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  rowTitle: { flexGrow: 1, flexShrink: 1, flexBasis: 0, fontSize: 15 },
  group: { gap: 8 },
  groupTitle: { color: "#BDCCE4", fontFamily: Fonts.medium, fontSize: 12, letterSpacing: 1, marginLeft: 4 },
  groupPanel: { position: "relative" },
  item: { minHeight: 56, paddingHorizontal: 16, paddingVertical: 6, gap: 2 },
  divider: { height: StyleSheet.hairlineWidth, marginHorizontal: 16, backgroundColor: "rgba(185,205,233,0.22)" },
  panel: {
    position: "relative",
    gap: 12,
    paddingHorizontal: 25,
    paddingTop: 20,
    paddingBottom: 20,
  },
});
