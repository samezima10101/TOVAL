import { useBottomTabBarHeight } from "expo-router/js-tabs";
import { useRef, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  type ScrollViewInstance,
  type ViewInstance,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useKeyboardEditor } from "@/src/components/common/KeyboardEditor";
import ScreenBackground from "@/src/components/common/ScreenBackground";
import DefaultTimerSettings from "@/src/components/menu/DefaultTimerSettings";
import ExternalLinkSettings from "@/src/components/menu/ExternalLinkSettings";
import NotificationSettings from "@/src/components/menu/NotificationSettings";
import SettingsAction from "@/src/components/menu/SettingsAction";
import {
  SettingsDivider,
  SettingsGroup,
} from "@/src/components/menu/SettingsLayout";
import UserSettings, {
  useUserSettings,
} from "@/src/components/menu/UserSettings";
import { Fonts } from "@/src/constants/theme";
import useGuardedPush from "@/src/hooks/useGuardedPush";
import useInputReveal from "@/src/hooks/useInputReveal";
import { useTutorial } from "@/src/tutorial/TutorialContext";

export default function MenuScreen() {
  const push = useGuardedPush();
  const { top } = useSafeAreaInsets();
  const { replay } = useTutorial();
  const { height: windowHeight } = useWindowDimensions();
  const tabBarHeight = useBottomTabBarHeight();
  const screenRef = useRef<ViewInstance>(null);
  const scrollRef = useRef<ScrollViewInstance>(null);
  const [bottomOffset, setBottomOffset] = useState(0);
  const userSettings = useUserSettings();
  const { contentBottomInset } = useKeyboardEditor({
    bottomOffset,
    toolbarHeight: 0,
  });
  const { revealInput, onScroll } = useInputReveal({
    scrollRef,
    getInput: userSettings.getInput,
    topInset: top + 76 + 8,
  });

  if (!userSettings.values) return null;

  return (
    <View
      ref={screenRef}
      style={{ flex: 1 }}
      onLayout={() => {
        screenRef.current?.measureInWindow((_x, y, _width, height) =>
          setBottomOffset(Math.max(0, windowHeight - y - height)),
        );
      }}
    >
      <ScreenBackground source={require("@/assets/bg/starry-bg.png")} />
      <ScrollView
        ref={scrollRef}
        style={
          userSettings.editingField
            ? { marginBottom: contentBottomInset }
            : undefined
        }
        onLayout={revealInput}
        onContentSizeChange={revealInput}
        onScroll={onScroll}
        scrollEventThrottle={16}
        keyboardShouldPersistTaps="never"
        keyboardDismissMode="on-drag"
        automaticallyAdjustKeyboardInsets={false}
        contentContainerStyle={[
          styles.content,
          { paddingTop: top + 76 + 12, paddingBottom: tabBarHeight + 20 },
        ]}
        contentInsetAdjustmentBehavior="never"
        scrollIndicatorInsets={{ top: top + 76, bottom: tabBarHeight }}
      >
        <View style={styles.heading}>
          <Text style={styles.title} accessibilityRole="header">
            メニュー
          </Text>
        </View>
        {/* DEBUG_CENTER: only development and explicitly internal builds. */}
        {__DEV__ || process.env.EXPO_PUBLIC_APP_ENV === "internal" ? (
          <SettingsGroup title="開発用">
            <SettingsAction
              title="デバッグ画面"
              onPress={() => push("/debug")}
            />
          </SettingsGroup>
        ) : null}
        <SettingsGroup title="基本設定">
          <UserSettings editor={userSettings} onRevealInput={revealInput} />
          <SettingsDivider />
          <DefaultTimerSettings />
        </SettingsGroup>
        <SettingsGroup title="お知らせ">
          <NotificationSettings />
        </SettingsGroup>
        <View style={styles.support}>
          <SettingsGroup title="サポート">
            <SettingsAction
              title="チュートリアル"
              accessibilityLabel="チュートリアルを始める"
              onPress={replay}
            />
            <SettingsDivider />
            <ExternalLinkSettings
              title="プライバシーポリシー"
              url="https://sleguas.com/pages/privacy"
            />
            <SettingsDivider />
            <ExternalLinkSettings
              title="お問い合わせ"
              url="https://sleguas.com/pages/contact"
            />
          </SettingsGroup>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 16, gap: 20 },
  heading: { gap: 2, paddingHorizontal: 4 },
  eyebrow: {
    color: "#B9CDE9",
    fontFamily: Fonts.pixel,
    fontSize: 11,
    letterSpacing: 2,
  },
  support: { gap: 8 },
  tutorialDescription: {
    color: "#BDCCE4",
    fontFamily: Fonts.regular,
    fontSize: 11,
    lineHeight: 17,
    paddingHorizontal: 4,
  },
  title: { color: "#FFFFFF", fontFamily: Fonts.bold, fontSize: 24 },
});
