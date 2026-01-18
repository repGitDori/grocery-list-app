import React from "react";
import { View, StyleSheet } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { Category, getCategoryColor, getCategoryTextColor } from "@/data/produceLibrary";
import { useTheme } from "@/hooks/useTheme";
import { BorderRadius, Spacing } from "@/constants/theme";

interface CategoryBadgeProps {
  category: Category;
  size?: "small" | "medium";
}

export function CategoryBadge({ category, size = "small" }: CategoryBadgeProps) {
  const { isDark } = useTheme();
  const backgroundColor = getCategoryColor(category, isDark);
  const textColor = getCategoryTextColor(category, isDark);

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor },
        size === "medium" && styles.mediumBadge,
      ]}
    >
      <ThemedText
        style={[
          styles.text,
          { color: textColor },
          size === "medium" && styles.mediumText,
        ]}
      >
        {category}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  mediumBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  text: {
    fontSize: 11,
    fontWeight: "600",
  },
  mediumText: {
    fontSize: 13,
  },
});
