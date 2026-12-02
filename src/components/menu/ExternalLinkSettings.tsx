import * as Linking from "expo-linking";
import { useRef, useState } from "react";
import { StyleSheet, Text } from "react-native";

import SettingsAction from "@/src/components/menu/SettingsAction";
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
    <>
      <SettingsAction
        title={title}
        accessibilityLabel={`${title}を外部ブラウザで開く`}
        onPress={() => void openPage()}
        busy={isOpening}
      />
      {error ? (
        <Text style={styles.error} accessibilityRole="alert">
          {error}
        </Text>
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  error: { color: "#FFE0E7", fontFamily: Fonts.regular, fontSize: 13, marginHorizontal: 16, marginBottom: 10 },
});
