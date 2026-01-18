import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  Image,
  TextInput,
  Switch,
  Pressable,
} from "react-native";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { BorderRadius, Spacing } from "@/constants/theme";
import { getUserProfile, saveUserProfile, clearCheckedItems, getGroceryList } from "@/lib/storage";
import Constants from "expo-constants";

export default function SettingsScreen() {
  const { theme } = useTheme();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();

  const [displayName, setDisplayName] = useState("");
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [checkedCount, setCheckedCount] = useState(0);

  useEffect(() => {
    const loadProfile = async () => {
      const profile = await getUserProfile();
      setDisplayName(profile.displayName);
      setNotificationsEnabled(profile.notificationsEnabled);
    };
    loadProfile();
  }, []);

  useEffect(() => {
    const loadCheckedCount = async () => {
      const items = await getGroceryList();
      setCheckedCount(items.filter((i) => i.checked).length);
    };
    loadCheckedCount();
  }, []);

  const handleSaveDisplayName = async () => {
    await saveUserProfile({
      displayName,
      notificationsEnabled,
    });
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handleToggleNotifications = async (value: boolean) => {
    setNotificationsEnabled(value);
    await saveUserProfile({
      displayName,
      notificationsEnabled: value,
    });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleClearCompleted = async () => {
    await clearCheckedItems();
    setCheckedCount(0);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  return (
    <KeyboardAwareScrollViewCompat
      style={[styles.container, { backgroundColor: theme.backgroundRoot }]}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: tabBarHeight + Spacing.xl,
        },
      ]}
    >
      {/* Profile Section */}
      <View style={styles.section}>
        <ThemedText type="h4" style={styles.sectionTitle}>
          Profile
        </ThemedText>
        <View
          style={[
            styles.profileCard,
            { backgroundColor: theme.backgroundDefault },
          ]}
        >
          <Image
            source={require("../../assets/images/avatar-preset.png")}
            style={styles.avatar}
            resizeMode="cover"
          />
          <View style={styles.profileInfo}>
            <ThemedText type="small" style={styles.inputLabel}>
              Display Name
            </ThemedText>
            <TextInput
              value={displayName}
              onChangeText={setDisplayName}
              onBlur={handleSaveDisplayName}
              placeholder="Enter your name"
              placeholderTextColor={theme.textSecondary}
              style={[
                styles.textInput,
                {
                  backgroundColor: theme.backgroundSecondary,
                  color: theme.text,
                },
              ]}
            />
          </View>
        </View>
      </View>

      {/* List Settings Section */}
      <View style={styles.section}>
        <ThemedText type="h4" style={styles.sectionTitle}>
          List Settings
        </ThemedText>
        <View
          style={[
            styles.settingsCard,
            { backgroundColor: theme.backgroundDefault },
          ]}
        >
          <Pressable
            onPress={handleClearCompleted}
            style={styles.settingRow}
            disabled={checkedCount === 0}
          >
            <View style={styles.settingInfo}>
              <Feather
                name="trash-2"
                size={20}
                color={checkedCount > 0 ? theme.error : theme.textSecondary}
              />
              <ThemedText
                style={[
                  styles.settingLabel,
                  checkedCount === 0 && { color: theme.textSecondary },
                ]}
              >
                Clear Completed Items
              </ThemedText>
            </View>
            {checkedCount > 0 ? (
              <View
                style={[
                  styles.badge,
                  { backgroundColor: theme.error },
                ]}
              >
                <ThemedText style={styles.badgeText}>{checkedCount}</ThemedText>
              </View>
            ) : null}
          </Pressable>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Feather name="archive" size={20} color={theme.textSecondary} />
              <View>
                <ThemedText style={{ color: theme.textSecondary }}>
                  Archive Old Lists
                </ThemedText>
                <ThemedText
                  type="small"
                  style={{ color: theme.textSecondary, opacity: 0.7 }}
                >
                  Coming soon
                </ThemedText>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* App Preferences Section */}
      <View style={styles.section}>
        <ThemedText type="h4" style={styles.sectionTitle}>
          App Preferences
        </ThemedText>
        <View
          style={[
            styles.settingsCard,
            { backgroundColor: theme.backgroundDefault },
          ]}
        >
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Feather name="bell" size={20} color={theme.text} />
              <ThemedText style={styles.settingLabel}>Notifications</ThemedText>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={handleToggleNotifications}
              trackColor={{
                false: theme.backgroundTertiary,
                true: theme.primary,
              }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <ThemedText
          type="small"
          style={[styles.footerText, { color: theme.textSecondary }]}
        >
          GroceryList v{Constants.expoConfig?.version || "1.0.0"}
        </ThemedText>
        <ThemedText
          type="small"
          style={[styles.footerText, { color: theme.textSecondary }]}
        >
          Data stored locally on your device
        </ThemedText>
      </View>
    </KeyboardAwareScrollViewCompat>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.lg,
  },
  section: {
    marginBottom: Spacing["2xl"],
  },
  sectionTitle: {
    marginBottom: Spacing.md,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    gap: Spacing.lg,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  profileInfo: {
    flex: 1,
  },
  inputLabel: {
    marginBottom: Spacing.xs,
    fontWeight: "600",
  },
  textInput: {
    height: 40,
    borderRadius: BorderRadius.xs,
    paddingHorizontal: Spacing.md,
    fontSize: 16,
  },
  settingsCard: {
    borderRadius: BorderRadius.md,
    overflow: "hidden",
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.lg,
  },
  settingInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  settingLabel: {
    fontSize: 16,
  },
  divider: {
    height: 1,
    marginHorizontal: Spacing.lg,
  },
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    minWidth: 24,
    alignItems: "center",
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
  footer: {
    alignItems: "center",
    marginTop: Spacing["3xl"],
    gap: Spacing.xs,
  },
  footerText: {
    textAlign: "center",
  },
});
