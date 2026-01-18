import React, { useState, useCallback, useMemo } from "react";
import { View, FlatList, StyleSheet, RefreshControl, Pressable, Share } from "react-native";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import * as Haptics from "expo-haptics";
import * as SMS from "expo-sms";
import { Platform, Alert } from "react-native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { ThemedText } from "@/components/ThemedText";
import {
  GroceryItem,
  getGroceryList,
  toggleItemChecked,
  deleteGroceryItem,
  moveToPantry,
  moveAllCheckedToPantry,
  getPantry,
  deletePantryItem,
  moveToGroceryList,
} from "@/lib/storage";
import { Category } from "@/data/produceLibrary";
import { GroceryItemCard } from "@/components/GroceryItemCard";
import { SearchBar } from "@/components/SearchBar";
import { SectionHeader } from "@/components/SectionHeader";
import { EmptyState } from "@/components/EmptyState";
import { CategoryBadge } from "@/components/CategoryBadge";
import type { RootStackParamList } from "@/navigation/RootStackNavigator";

type ListItem =
  | { type: "groceryHeader" }
  | { type: "categoryHeader"; category: Category; count: number }
  | { type: "groceryItem"; item: GroceryItem }
  | { type: "pantryHeader" }
  | { type: "pantryCategoryHeader"; category: Category; count: number }
  | { type: "pantryItem"; item: GroceryItem }
  | { type: "emptyGrocery" }
  | { type: "emptyPantry" };

export default function MyListScreen() {
  const { theme } = useTheme();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const [groceryItems, setGroceryItems] = useState<GroceryItem[]>([]);
  const [pantryItems, setPantryItems] = useState<GroceryItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadItems = useCallback(async () => {
    try {
      const [grocery, pantry] = await Promise.all([getGroceryList(), getPantry()]);
      setGroceryItems(grocery);
      setPantryItems(pantry);
    } catch (error) {
      console.error("Failed to load items:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadItems();
    }, [loadItems])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadItems();
    setRefreshing(false);
  };

  const handleToggle = async (id: string) => {
    await toggleItemChecked(id);
    setGroceryItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const handleDeleteGrocery = async (id: string) => {
    await deleteGroceryItem(id);
    setGroceryItems((prev) => prev.filter((item) => item.id !== id));
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handleMoveToPantry = async (id: string) => {
    await moveToPantry(id);
    const item = groceryItems.find((i) => i.id === id);
    if (item) {
      setGroceryItems((prev) => prev.filter((i) => i.id !== id));
      setPantryItems((prev) => [
        ...prev,
        { ...item, id: `pantry-${Date.now()}`, checked: false },
      ]);
    }
  };

  const handleMoveAllToPantry = async () => {
    const checkedItems = groceryItems.filter((i) => i.checked);
    await moveAllCheckedToPantry();
    setGroceryItems((prev) => prev.filter((item) => !item.checked));
    setPantryItems((prev) => [
      ...prev,
      ...checkedItems.map((item) => ({
        ...item,
        id: `pantry-${Date.now()}-${Math.random()}`,
        checked: false,
      })),
    ]);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handleDeletePantry = async (id: string) => {
    await deletePantryItem(id);
    setPantryItems((prev) => prev.filter((item) => item.id !== id));
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const handleMoveToList = async (id: string) => {
    await moveToGroceryList(id);
    const item = pantryItems.find((i) => i.id === id);
    if (item) {
      setPantryItems((prev) => prev.filter((i) => i.id !== id));
      setGroceryItems((prev) => [
        ...prev,
        { ...item, id: `item-${Date.now()}`, checked: false },
      ]);
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const generateShareText = useCallback(() => {
    if (groceryItems.length === 0) return "";

    const uncheckedItems = groceryItems.filter((item) => !item.checked);
    if (uncheckedItems.length === 0) return "";

    const groups = groupByCategory(uncheckedItems);
    let text = "Grocery List:\n\n";

    groups.forEach((group) => {
      text += `${group.category}:\n`;
      group.data.forEach((item) => {
        text += `  - ${item.name}${item.quantity > 1 ? ` (x${item.quantity})` : ""}\n`;
      });
      text += "\n";
    });

    return text.trim();
  }, [groceryItems]);

  const handleShareList = async () => {
    const text = generateShareText();

    if (!text) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return;
    }

    try {
      const isAvailable = await SMS.isAvailableAsync();

      if (isAvailable) {
        await SMS.sendSMSAsync([], text);
      } else {
        await Share.share({
          message: text,
          title: "Grocery List",
        });
      }
    } catch (error) {
      console.error("Share failed:", error);
    }
  };

  const checkedCount = useMemo(
    () => groceryItems.filter((i) => i.checked).length,
    [groceryItems]
  );

  const filteredGroceryItems = useMemo(() => {
    if (!searchQuery.trim()) return groceryItems;
    const query = searchQuery.toLowerCase();
    return groceryItems.filter((item) => item.name.toLowerCase().includes(query));
  }, [groceryItems, searchQuery]);

  const filteredPantryItems = useMemo(() => {
    if (!searchQuery.trim()) return pantryItems;
    const query = searchQuery.toLowerCase();
    return pantryItems.filter((item) => item.name.toLowerCase().includes(query));
  }, [pantryItems, searchQuery]);

  const groupByCategory = (items: GroceryItem[]) => {
    const groups: Record<Category, GroceryItem[]> = {
      Vegetables: [],
      Fruits: [],
      Dairy: [],
      Meat: [],
      Pantry: [],
      Other: [],
    };
    items.forEach((item) => {
      groups[item.category].push(item);
    });
    return Object.entries(groups)
      .filter(([_, items]) => items.length > 0)
      .map(([category, data]) => ({ category: category as Category, data }));
  };

  const flatData = useMemo(() => {
    const result: ListItem[] = [];

    // Grocery section
    result.push({ type: "groceryHeader" });

    if (filteredGroceryItems.length === 0) {
      result.push({ type: "emptyGrocery" });
    } else {
      const sortedGrocery = [...filteredGroceryItems].sort((a, b) => {
        if (a.checked !== b.checked) return a.checked ? 1 : -1;
        return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
      });
      const groceryGroups = groupByCategory(sortedGrocery);
      groceryGroups.forEach((group) => {
        result.push({ type: "categoryHeader", category: group.category, count: group.data.length });
        group.data.forEach((item) => {
          result.push({ type: "groceryItem", item });
        });
      });
    }

    // Pantry section
    result.push({ type: "pantryHeader" });

    if (filteredPantryItems.length === 0) {
      result.push({ type: "emptyPantry" });
    } else {
      const sortedPantry = [...filteredPantryItems].sort(
        (a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime()
      );
      const pantryGroups = groupByCategory(sortedPantry);
      pantryGroups.forEach((group) => {
        result.push({ type: "pantryCategoryHeader", category: group.category, count: group.data.length });
        group.data.forEach((item) => {
          result.push({ type: "pantryItem", item });
        });
      });
    }

    return result;
  }, [filteredGroceryItems, filteredPantryItems]);

  const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
  const buttonScale = useSharedValue(1);

  const animatedButtonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  const handleButtonPressIn = () => {
    buttonScale.value = withSpring(0.95, { damping: 15 });
  };

  const handleButtonPressOut = () => {
    buttonScale.value = withSpring(1, { damping: 15 });
  };

  const renderItem = ({ item }: { item: ListItem }) => {
    switch (item.type) {
      case "groceryHeader":
        return (
          <View style={styles.sectionTitleRow}>
            <View style={styles.sectionTitleLeft}>
              <Feather name="shopping-cart" size={20} color={theme.primary} />
              <ThemedText type="h3" style={{ color: theme.primary }}>
                Shopping List
              </ThemedText>
            </View>
            <View style={styles.headerActions}>
              {groceryItems.filter((i) => !i.checked).length > 0 ? (
                <Pressable
                  onPress={handleShareList}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  style={styles.shareButton}
                >
                  <Feather name="share" size={18} color="#FFFFFF" />
                  <ThemedText style={styles.shareButtonText}>Share</ThemedText>
                </Pressable>
              ) : null}
              <Pressable
                onPress={() => navigation.navigate("AddItem", { destination: "shopping" })}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Feather name="plus-circle" size={24} color={theme.primary} />
              </Pressable>
            </View>
          </View>
        );
      case "categoryHeader":
        return <SectionHeader title={item.category} count={item.count} />;
      case "groceryItem":
        return (
          <GroceryItemCard
            item={item.item}
            onToggle={handleToggle}
            onDelete={handleDeleteGrocery}
            onMoveToPantry={handleMoveToPantry}
          />
        );
      case "emptyGrocery":
        return (
          <View style={styles.emptySection}>
            <ThemedText type="body" style={{ color: theme.textSecondary }}>
              No items to buy. Tap + to add items.
            </ThemedText>
          </View>
        );
      case "pantryHeader":
        return (
          <View style={styles.pantryHeaderMargin}>
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <View style={styles.sectionTitleRow}>
              <View style={styles.sectionTitleLeft}>
                <Feather name="home" size={20} color={theme.secondary} />
                <ThemedText type="h3" style={{ color: theme.secondary }}>
                  At Home
                </ThemedText>
              </View>
              <Pressable
                onPress={() => navigation.navigate("AddItem", { destination: "pantry" })}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Feather name="plus-circle" size={24} color={theme.secondary} />
              </Pressable>
            </View>
          </View>
        );
      case "pantryCategoryHeader":
        return <SectionHeader title={item.category} count={item.count} />;
      case "pantryItem":
        return (
          <PantryItemCard
            item={item.item}
            onMoveToList={handleMoveToList}
            onDelete={handleDeletePantry}
          />
        );
      case "emptyPantry":
        return (
          <View style={styles.emptySection}>
            <ThemedText type="body" style={{ color: theme.textSecondary }}>
              No items at home. Add what you have.
            </ThemedText>
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <FlatList
        data={flatData}
        keyExtractor={(item, index) => {
          if (item.type === "groceryHeader") return "grocery-header";
          if (item.type === "pantryHeader") return "pantry-header";
          if (item.type === "emptyGrocery") return "empty-grocery";
          if (item.type === "emptyPantry") return "empty-pantry";
          if (item.type === "categoryHeader") return `cat-${item.category}`;
          if (item.type === "pantryCategoryHeader") return `pantry-cat-${item.category}`;
          if (item.type === "groceryItem") return item.item.id;
          if (item.type === "pantryItem") return item.item.id;
          return `item-${index}`;
        }}
        renderItem={renderItem}
        ListHeaderComponent={
          <View style={styles.searchContainer}>
            <SearchBar
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search all items..."
            />
          </View>
        }
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: headerHeight + Spacing.xl,
            paddingBottom: tabBarHeight + Spacing.xl + (checkedCount > 0 ? 70 : 0),
          },
        ]}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.primary}
            progressViewOffset={headerHeight}
          />
        }
        showsVerticalScrollIndicator={false}
      />

      {checkedCount > 0 ? (
        <AnimatedPressable
          onPress={handleMoveAllToPantry}
          onPressIn={handleButtonPressIn}
          onPressOut={handleButtonPressOut}
          style={[
            styles.purchasedButton,
            { backgroundColor: theme.success, bottom: tabBarHeight + Spacing.lg },
            animatedButtonStyle,
          ]}
        >
          <Feather name="check-circle" size={20} color="#FFFFFF" />
          <ThemedText style={styles.purchasedButtonText}>
            Move {checkedCount} Purchased to Pantry
          </ThemedText>
        </AnimatedPressable>
      ) : null}
    </View>
  );
}

interface PantryItemCardProps {
  item: GroceryItem;
  onMoveToList: (id: string) => void;
  onDelete: (id: string) => void;
}

function PantryItemCard({ item, onMoveToList, onDelete }: PantryItemCardProps) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.pantryItemContainer,
        { backgroundColor: theme.backgroundDefault },
      ]}
    >
      <View style={styles.pantryItemContent}>
        <View style={styles.pantryTopRow}>
          <ThemedText type="body" style={styles.pantryItemName}>
            {item.name}
          </ThemedText>
          <CategoryBadge category={item.category} />
        </View>
        <ThemedText type="small" style={{ color: theme.textSecondary }}>
          Qty: {item.quantity}
        </ThemedText>
      </View>

      <View style={styles.pantryActions}>
        <Pressable
          onPress={() => onMoveToList(item.id)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          style={[styles.pantryActionButton, { backgroundColor: theme.primary }]}
        >
          <Feather name="shopping-cart" size={14} color="#FFFFFF" />
        </Pressable>
        <Pressable
          onPress={() => onDelete(item.id)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          style={styles.pantryDeleteButton}
        >
          <Feather name="trash-2" size={18} color={theme.error} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
  },
  searchContainer: {
    marginBottom: Spacing.lg,
  },
  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: Spacing.md,
  },
  sectionTitleLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  shareButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    backgroundColor: "#2D7A3E",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  shareButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  pantryHeaderMargin: {
    marginTop: Spacing["2xl"],
  },
  divider: {
    height: 1,
    marginBottom: Spacing.lg,
  },
  emptySection: {
    paddingVertical: Spacing["2xl"],
    alignItems: "center",
  },
  purchasedButton: {
    position: "absolute",
    left: Spacing.lg,
    right: Spacing.lg,
    height: 52,
    borderRadius: BorderRadius.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  purchasedButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  pantryItemContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
  },
  pantryItemContent: {
    flex: 1,
  },
  pantryTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.xs,
  },
  pantryItemName: {
    fontWeight: "500",
    flex: 1,
    marginRight: Spacing.sm,
  },
  pantryActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  pantryActionButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  pantryDeleteButton: {
    padding: Spacing.sm,
  },
});
