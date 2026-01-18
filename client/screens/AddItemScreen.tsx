import React, { useState, useMemo, useCallback } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  Pressable,
  TextInput,
} from "react-native";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { useHeaderHeight } from "@react-navigation/elements";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { useTheme } from "@/hooks/useTheme";
import { BorderRadius, Spacing } from "@/constants/theme";
import { ThemedText } from "@/components/ThemedText";
import { SearchBar } from "@/components/SearchBar";
import { ProduceCard } from "@/components/ProduceCard";
import { CategoryBadge } from "@/components/CategoryBadge";
import { Button } from "@/components/Button";
import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { produceLibrary, categories, Category, ProduceItem } from "@/data/produceLibrary";
import { addGroceryItem, addPantryItem, getGroceryList, getPantry, GroceryItem } from "@/lib/storage";
import type { RootStackParamList } from "@/navigation/RootStackNavigator";

type TabType = "library" | "custom";

export default function AddItemScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, "AddItem">>();
  const headerHeight = useHeaderHeight();
  const insets = useSafeAreaInsets();

  const destination = route.params?.destination || "shopping";

  const [activeTab, setActiveTab] = useState<TabType>("library");
  const [searchQuery, setSearchQuery] = useState("");
  const [addedItems, setAddedItems] = useState<string[]>([]);
  const [existingItemNames, setExistingItemNames] = useState<string[]>([]);

  // Custom item form
  const [customName, setCustomName] = useState("");
  const [customQuantity, setCustomQuantity] = useState("1");
  const [customCategory, setCustomCategory] = useState<Category>("Other");
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);

  React.useEffect(() => {
    const loadExisting = async () => {
      const groceryItems = await getGroceryList();
      const pantryItems = await getPantry();
      const allNames = [
        ...groceryItems.map((i) => i.name.toLowerCase()),
        ...pantryItems.map((i) => i.name.toLowerCase()),
      ];
      setExistingItemNames(allNames);
    };
    loadExisting();
  }, []);

  const filteredProduce = useMemo(() => {
    if (!searchQuery.trim()) return produceLibrary;
    const query = searchQuery.toLowerCase();
    return produceLibrary.filter((item) =>
      item.name.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handleAddFromLibrary = async (item: ProduceItem) => {
    try {
      if (destination === "pantry") {
        await addPantryItem({
          name: item.name,
          category: item.category,
          quantity: 1,
        });
      } else {
        await addGroceryItem({
          name: item.name,
          category: item.category,
          quantity: 1,
        });
      }
      setAddedItems((prev) => [...prev, item.id]);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (error) {
      console.error("Failed to add item:", error);
    }
  };

  const handleAddCustomItem = async () => {
    if (!customName.trim()) return;

    try {
      if (destination === "pantry") {
        await addPantryItem({
          name: customName.trim(),
          category: customCategory,
          quantity: parseInt(customQuantity) || 1,
        });
      } else {
        await addGroceryItem({
          name: customName.trim(),
          category: customCategory,
          quantity: parseInt(customQuantity) || 1,
        });
      }
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setCustomName("");
      setCustomQuantity("1");
      setCustomCategory("Other");
      navigation.goBack();
    } catch (error) {
      console.error("Failed to add custom item:", error);
    }
  };

  const renderProduceItem = useCallback(
    ({ item }: { item: ProduceItem }) => (
      <View style={styles.produceItemWrapper}>
        <ProduceCard
          item={item}
          onAdd={handleAddFromLibrary}
          isAdded={
            addedItems.includes(item.id) ||
            existingItemNames.includes(item.name.toLowerCase())
          }
        />
      </View>
    ),
    [addedItems, existingItemNames]
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <View
        style={[
          styles.content,
          { paddingTop: headerHeight + Spacing.xl },
        ]}
      >
        {/* Tab Switcher */}
        <View
          style={[styles.tabContainer, { backgroundColor: theme.backgroundDefault }]}
        >
          <Pressable
            onPress={() => setActiveTab("library")}
            style={[
              styles.tab,
              activeTab === "library" && {
                backgroundColor: theme.primary,
              },
            ]}
          >
            <ThemedText
              style={[
                styles.tabText,
                {
                  color:
                    activeTab === "library" ? "#FFFFFF" : theme.textSecondary,
                },
              ]}
            >
              Produce Library
            </ThemedText>
          </Pressable>
          <Pressable
            onPress={() => setActiveTab("custom")}
            style={[
              styles.tab,
              activeTab === "custom" && {
                backgroundColor: theme.primary,
              },
            ]}
          >
            <ThemedText
              style={[
                styles.tabText,
                {
                  color:
                    activeTab === "custom" ? "#FFFFFF" : theme.textSecondary,
                },
              ]}
            >
              Custom Item
            </ThemedText>
          </Pressable>
        </View>

        {activeTab === "library" ? (
          <>
            <View style={styles.searchWrapper}>
              <SearchBar
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search produce..."
              />
            </View>
            <FlatList
              data={filteredProduce}
              keyExtractor={(item) => item.id}
              renderItem={renderProduceItem}
              numColumns={2}
              contentContainerStyle={[
                styles.listContent,
                { paddingBottom: insets.bottom + Spacing.xl },
              ]}
              showsVerticalScrollIndicator={false}
            />
          </>
        ) : (
          <KeyboardAwareScrollViewCompat
            contentContainerStyle={[
              styles.customFormContent,
              { paddingBottom: insets.bottom + Spacing.xl },
            ]}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.formGroup}>
              <ThemedText type="small" style={styles.label}>
                Item Name
              </ThemedText>
              <TextInput
                value={customName}
                onChangeText={setCustomName}
                placeholder="e.g., Organic Milk"
                placeholderTextColor={theme.textSecondary}
                style={[
                  styles.textInput,
                  {
                    backgroundColor: theme.backgroundDefault,
                    color: theme.text,
                  },
                ]}
              />
            </View>

            <View style={styles.formGroup}>
              <ThemedText type="small" style={styles.label}>
                Quantity
              </ThemedText>
              <TextInput
                value={customQuantity}
                onChangeText={setCustomQuantity}
                placeholder="1"
                placeholderTextColor={theme.textSecondary}
                keyboardType="number-pad"
                style={[
                  styles.textInput,
                  {
                    backgroundColor: theme.backgroundDefault,
                    color: theme.text,
                  },
                ]}
              />
            </View>

            <View style={styles.formGroup}>
              <ThemedText type="small" style={styles.label}>
                Category
              </ThemedText>
              <Pressable
                onPress={() => setShowCategoryPicker(!showCategoryPicker)}
                style={[
                  styles.categorySelector,
                  { backgroundColor: theme.backgroundDefault },
                ]}
              >
                <CategoryBadge category={customCategory} size="medium" />
                <Feather
                  name={showCategoryPicker ? "chevron-up" : "chevron-down"}
                  size={20}
                  color={theme.textSecondary}
                />
              </Pressable>
              {showCategoryPicker ? (
                <View
                  style={[
                    styles.categoryOptions,
                    { backgroundColor: theme.backgroundDefault },
                  ]}
                >
                  {categories.map((cat) => (
                    <Pressable
                      key={cat}
                      onPress={() => {
                        setCustomCategory(cat);
                        setShowCategoryPicker(false);
                      }}
                      style={[
                        styles.categoryOption,
                        customCategory === cat && {
                          backgroundColor: theme.backgroundSecondary,
                        },
                      ]}
                    >
                      <CategoryBadge category={cat} />
                    </Pressable>
                  ))}
                </View>
              ) : null}
            </View>

            <Button
              onPress={handleAddCustomItem}
              disabled={!customName.trim()}
              style={styles.addButton}
            >
              Add to List
            </Button>
          </KeyboardAwareScrollViewCompat>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  tabContainer: {
    flexDirection: "row",
    borderRadius: BorderRadius.sm,
    padding: Spacing.xs,
    marginBottom: Spacing.lg,
  },
  tab: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.xs,
    alignItems: "center",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "600",
  },
  searchWrapper: {
    marginBottom: Spacing.md,
  },
  listContent: {
    paddingBottom: Spacing.xl,
  },
  produceItemWrapper: {
    flex: 1,
    maxWidth: "50%",
  },
  customFormContent: {
    paddingTop: Spacing.md,
  },
  formGroup: {
    marginBottom: Spacing["2xl"],
  },
  label: {
    marginBottom: Spacing.sm,
    fontWeight: "600",
  },
  textInput: {
    height: Spacing.inputHeight,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.lg,
    fontSize: 16,
  },
  categorySelector: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: Spacing.inputHeight,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.lg,
  },
  categoryOptions: {
    marginTop: Spacing.sm,
    borderRadius: BorderRadius.sm,
    padding: Spacing.sm,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  categoryOption: {
    padding: Spacing.sm,
    borderRadius: BorderRadius.xs,
  },
  addButton: {
    marginTop: Spacing.lg,
  },
});
