import { Fragment, useCallback, useRef, useState } from "react";
import {
  Keyboard,
  StyleSheet,
  Text,
  type TextInputInstance,
} from "react-native";

import { KeyboardEditorInput } from "@/src/components/common/KeyboardEditor";
import {
  SettingsDivider,
  SettingsItem,
  SettingsTitle,
} from "@/src/components/menu/SettingsLayout";
import { Fonts } from "@/src/constants/theme";
import { MAX_TASK_NAME_LENGTH } from "@/src/domain/common/types";
import { MAX_USER_NAME_LENGTH } from "@/src/domain/reminder";
import { useAppState } from "@/src/state/AppStateProvider";

type TextSettingKey = "taskName" | "userName";

const TEXT_SETTINGS = [
  {
    key: "taskName",
    title: "タスク",
    label: "タスク名",
    placeholder: "集中するタスクを入力",
    limit: MAX_TASK_NAME_LENGTH,
  },
  {
    key: "userName",
    title: "ユーザー名",
    label: "ユーザー名",
    placeholder: "ユーザー名を入力",
    limit: MAX_USER_NAME_LENGTH,
  },
] as const;

// Keep drafts per field; only the keyboard's confirmation saves them.
export function useUserSettings() {
  const { state, setTaskName, setUserName } = useAppState();
  const inputRefs = useRef<Record<TextSettingKey, TextInputInstance | null>>({
    taskName: null,
    userName: null,
  });
  const textSavingRef = useRef(false);
  const [editingField, setEditingField] = useState<TextSettingKey | null>(null);
  const [drafts, setDrafts] = useState<Partial<Record<TextSettingKey, string>>>(
    {},
  );
  const [errors, setErrors] = useState<
    Partial<Record<TextSettingKey, string | null>>
  >({});
  const [textSaving, setTextSaving] = useState(false);
  const getInput = useCallback(
    () => Object.values(inputRefs.current).find((input) => input?.isFocused()),
    [],
  );

  const clearTextDraft = (field: TextSettingKey) => {
    setDrafts((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
    setErrors((current) => ({ ...current, [field]: null }));
  };

  const saveTextEdit = async () => {
    if (textSavingRef.current || !editingField || !state) return;
    const field = editingField;
    const value = drafts[field] ?? state[field];
    const label = field === "taskName" ? "タスク名" : "ユーザー名";
    const limit =
      field === "taskName" ? MAX_TASK_NAME_LENGTH : MAX_USER_NAME_LENGTH;
    // Keep existing over-limit values editable, but require shortening to save.
    if (value.length > limit) return;
    if (!value.trim()) {
      setErrors((current) => ({
        ...current,
        [field]: label + "を入力してください。",
      }));
      inputRefs.current[field]?.focus();
      return;
    }
    textSavingRef.current = true;
    setTextSaving(true);
    setErrors((current) => ({ ...current, [field]: null }));
    try {
      await (field === "taskName" ? setTaskName : setUserName)(value);
      clearTextDraft(field);
      setEditingField(null);
      Keyboard.dismiss();
    } catch (cause) {
      setErrors((current) => ({
        ...current,
        [field]:
          cause instanceof Error
            ? cause.message
            : label + "を保存できませんでした。",
      }));
      requestAnimationFrame(() => inputRefs.current[field]?.focus());
    } finally {
      textSavingRef.current = false;
      setTextSaving(false);
    }
  };

  const beginEdit = (field: TextSettingKey) => {
    if (!state) return;
    setDrafts((current) => ({
      ...current,
      [field]: current[field] ?? state[field],
    }));
    setEditingField(field);
  };

  const changeText = (field: TextSettingKey, value: string) => {
    setDrafts((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: null }));
  };

  return {
    values: state && { taskName: state.taskName, userName: state.userName },
    inputRefs,
    getInput,
    editingField,
    drafts,
    errors,
    textSaving,
    beginEdit,
    endEdit: (field: TextSettingKey) => {
      setEditingField((current) => current === field ? null : current);
    },
    changeText,
    saveTextEdit,
  };
}

type UserSettingsEditor = ReturnType<typeof useUserSettings>;

export default function UserSettings({
  editor,
  onRevealInput,
}: {
  editor: UserSettingsEditor;
  onRevealInput: () => void;
}) {
  const { values, inputRefs, editingField, drafts, errors, textSaving } =
    editor;
  if (!values) return null;

  return (
    <>
      {TEXT_SETTINGS.map((setting) => (
        <Fragment key={setting.key}>
          {setting.key === "userName" ? <SettingsDivider /> : null}
          <SettingsItem>
            <SettingsTitle style={styles.label}>{setting.title}</SettingsTitle>
            <KeyboardEditorInput
              ref={(input) => {
                inputRefs.current[setting.key] = input;
              }}
              autoFocus={false}
              multiline={false}
              textAlignVertical="center"
              value={drafts[setting.key] ?? values[setting.key]}
              onFocus={() => {
                editor.beginEdit(setting.key);
                onRevealInput();
              }}
              onBlur={() => editor.endEdit(setting.key)}
              onLayout={onRevealInput}
              onChangeText={(value) => editor.changeText(setting.key, value)}
              style={[
                styles.value,
                styles.textInput,
                editingField === setting.key && styles.textInputActive,
              ]}
              maxLength={setting.limit}
              editable={!textSaving}
              placeholder={setting.placeholder}
              placeholderTextColor="#B7BCCB"
              autoCorrect={false}
              returnKeyType="done"
              submitBehavior="submit"
              onSubmitEditing={() => void editor.saveTextEdit()}
              accessibilityLabel={setting.label}
              accessibilityHint={`${setting.limit}文字以内で入力し、キーボードの完了で保存します`}
            />
            {textSaving && editingField === setting.key ? (
              <Text style={styles.status} accessibilityLiveRegion="polite">保存中…</Text>
            ) : null}
            {editingField !== setting.key &&
            drafts[setting.key] !== undefined &&
            drafts[setting.key] !== values[setting.key] ? (
              <Text style={styles.status}>未保存</Text>
            ) : null}
            {errors[setting.key] ? (
              <Text style={styles.error} accessibilityRole="alert">
                {errors[setting.key]}
              </Text>
            ) : null}
          </SettingsItem>
        </Fragment>
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 15, marginTop: 4 },
  value: { color: "#E1EAF9", fontFamily: Fonts.medium, fontSize: 15 },
  textInput: {
    flex: 0,
    alignSelf: "stretch",
    minWidth: 0,
    minHeight: 44,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "rgba(185,205,233,0.18)",
    backgroundColor: "rgba(185,205,233,0.06)",
    textAlign: "left",
  },
  textInputActive: { backgroundColor: "rgba(185,205,233,0.12)" },
  status: { color: "#E0E3EE", fontFamily: Fonts.regular, fontSize: 12 },
  error: { color: "#FFE0E7", fontFamily: Fonts.regular, fontSize: 13 },
});
