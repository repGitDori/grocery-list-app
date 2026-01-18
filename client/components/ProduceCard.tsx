import React from "react";
import { StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  WithSpringConfig,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { CategoryBadge } from "@/components/CategoryBadge";
import { useTheme } from "@/hooks/useTheme";
import { BorderRadius, Spacing } from "@/constants/theme";
import { ProduceItem } from "@/data/produceLibrary";

interface ProduceCardProps {
  item: ProduceItem;
  onAdd: (item: ProduceItem) => void;
  isAdded?: boolean;
}

const springConfig: WithSpringConfig = {
  damping: 15,
  mass: 0.3,
  stiffness: 150,
  overshootClamping: true,
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function ProduceCard({ item, onAdd, isAdded = false }: ProduceCardProps) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95, springConfig);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, springConfig);
  };

  const handlePress = () => {
    if (!isAdded) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onAdd(item);
    }
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.container,
        { backgroundColor: theme.backgroundDefault },
        isAdded && { opacity: 0.5 },
        animatedStyle,
      ]}
      disabled={isAdded}
    >
      <ThemedText type="body" style={styles.name}>
        {item.name}
      </ThemedText>
      <CategoryBadge category={item.category} />
      <Feather
        name={isAdded ? "check" : "plus"}
        size={20}
        color={isAdded ? theme.success : theme.primary}
        style={styles.icon}
      />
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    margin: Spacing.xs,
    minWidth: 100,
    alignItems: "center",
    gap: Spacing.sm,
  },
  name: {
    fontWeight: "500",
    textAlign: "center",
  },
  icon: {
    marginTop: Spacing.xs,
  },
});
