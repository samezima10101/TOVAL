import * as Linking from "expo-linking";
import { useRef, useState } from "react";
import { StyleSheet, Text } from "react-native";

import PrimaryButton from "@/src/components/common/PrimaryButton";
import { SettingsCard, SettingsTitle } from "@/src/components/menu/SettingsLayout";
import { Fonts } from "@/src/constants/theme";

export default function ExternalLinkSettings({
  title,
  url,
}: {
  title: string;
  url: string;
}) {
  const openingRef = useRef(false);
  const [isOpening, setIsOpening] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openPage = async () => {
    if (openingRef.current) return;
    openingRef.current = true;
    setIsOpening(true);
    setError(null);
    try {
      await Linking.openURL(url);
    } catch {
      setError("ページを開けませんでした。もう一度お試しください。");
    } finally {
      openingRef.current = false;
      setIsOpening(false);
    }
  };

  return (
    <SettingsCard>
      <SettingsTitle>{title}</SettingsTitle>
      <Text style={styles.description}>外部ブラウザで開きます。</Text>
      <PrimaryButton
        title="ページを開く"
        accessibilityLabel={`${title}を外部ブラウザで開く`}
        onPress={() => void openPage()}
        loading={isOpening}
      />
      {error ? (
        <Text style={styles.error} accessibilityRole="alert">
          {error}
        </Text>
      ) : null}
    </SettingsCard>
  );
}

const styles = StyleSheet.create({
  description: {
    color: "#E0E3EE",
    fontFamily: Fonts.regular,
    fontSize: 14,
    lineHeight: 22,
  },
  error: { color: "#FFE0E7", fontFamily: Fonts.regular, fontSize: 13 },
});
