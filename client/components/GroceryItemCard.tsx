import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  WithSpringConfig,
  interpolateColor,
  withTiming,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { CategoryBadge } from "@/components/CategoryBadge";
import { useTheme } from "@/hooks/useTheme";
import { BorderRadius, Spacing } from "@/constants/theme";
import { GroceryItem } from "@/lib/storage";

interface GroceryItemCardProps {
  item: GroceryItem;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onMoveToPantry?: (id: string) => void;
}

const springConfig: WithSpringConfig = {
  damping: 15,
  mass: 0.3,
  stiffness: 150,
  overshootClamping: true,
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function GroceryItemCard({ item, onToggle, onDelete, onMoveToPantry }: GroceryItemCardProps) {
  const { theme, isDark } = useTheme();
  const scale = useSharedValue(1);
  const checkAnimation = useSharedValue(item.checked ? 1 : 0);

  React.useEffect(() => {
    checkAnimation.value = withTiming(item.checked ? 1 : 0, { duration: 200 });
  }, [item.checked]);

  const animatedContainerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: 0.5 + (1 - checkAnimation.value) * 0.5,
  }));

  const animatedTextStyle = useAnimatedStyle(() => ({
    textDecorationLine: item.checked ? "line-through" : "none",
  }));

  const animatedCheckboxStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      checkAnimation.value,
      [0, 1],
      ["transparent", isDark ? "#4ADE80" : "#2D7A3E"]
    ),
    borderColor: interpolateColor(
      checkAnimation.value,
      [0, 1],
      [isDark ? "#404244" : "#E5E7EB", isDark ? "#4ADE80" : "#2D7A3E"]
    ),
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.97, springConfig);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, springConfig);
  };

  const handleToggle = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onToggle(item.id);
  };

  const handleDelete = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onDelete(item.id);
  };

  const handleMoveToPantry = () => {
    if (onMoveToPantry) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      onMoveToPantry(item.id);
    }
  };

  return (
    <AnimatedPressable
      onPress={handleToggle}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.container,
        { backgroundColor: theme.backgroundDefault },
        animatedContainerStyle,
      ]}
    >
      <Animated.View style={[styles.checkbox, animatedCheckboxStyle]}>
        {item.checked ? (
          <Feather name="check" size={14} color="#FFFFFF" />
        ) : null}
      </Animated.View>

      <View style={styles.content}>
        <View style={styles.topRow}>
          <Animated.Text
            style={[
              styles.itemName,
              { color: theme.text },
              animatedTextStyle,
            ]}
          >
            {item.name}
          </Animated.Text>
          <CategoryBadge category={item.category} />
        </View>
        <ThemedText type="small" style={{ color: theme.textSecondary }}>
          Qty: {item.quantity}
        </ThemedText>
      </View>

      <View style={styles.actions}>
        {item.checked && onMoveToPantry ? (
          <Pressable
            onPress={handleMoveToPantry}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            style={[styles.pantryButton, { backgroundColor: theme.success }]}
          >
            <Feather name="home" size={14} color="#FFFFFF" />
          </Pressable>
        ) : null}
        <Pressable
          onPress={handleDelete}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          style={styles.deleteButton}
        >
          <Feather name="trash-2" size={18} color={theme.error} />
        </Pressable>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: BorderRadius.xs,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  content: {
    flex: 1,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.xs,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "500",
    flex: 1,
    marginRight: Spacing.sm,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  pantryButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  deleteButton: {
    padding: Spacing.sm,
  },
});
