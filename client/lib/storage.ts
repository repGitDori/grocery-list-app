import AsyncStorage from "@react-native-async-storage/async-storage";
import { Category } from "@/data/produceLibrary";

export interface GroceryItem {
  id: string;
  name: string;
  category: Category;
  quantity: number;
  checked: boolean;
  dateAdded: string;
}

export interface UserProfile {
  displayName: string;
  notificationsEnabled: boolean;
}

const GROCERY_LIST_KEY = "@grocery_list";
const PANTRY_KEY = "@pantry";
const USER_PROFILE_KEY = "@user_profile";

export async function getGroceryList(): Promise<GroceryItem[]> {
  try {
    const data = await AsyncStorage.getItem(GROCERY_LIST_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error reading grocery list:", error);
    return [];
  }
}

export async function saveGroceryList(items: GroceryItem[]): Promise<void> {
  try {
    await AsyncStorage.setItem(GROCERY_LIST_KEY, JSON.stringify(items));
  } catch (error) {
    console.error("Error saving grocery list:", error);
    throw error;
  }
}

export async function addGroceryItem(item: Omit<GroceryItem, "id" | "dateAdded" | "checked">): Promise<GroceryItem> {
  const items = await getGroceryList();
  const newItem: GroceryItem = {
    ...item,
    id: `item-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    checked: false,
    dateAdded: new Date().toISOString(),
  };
  items.push(newItem);
  await saveGroceryList(items);
  return newItem;
}

export async function updateGroceryItem(id: string, updates: Partial<GroceryItem>): Promise<void> {
  const items = await getGroceryList();
  const index = items.findIndex((item) => item.id === id);
  if (index !== -1) {
    items[index] = { ...items[index], ...updates };
    await saveGroceryList(items);
  }
}

export async function deleteGroceryItem(id: string): Promise<void> {
  const items = await getGroceryList();
  const filtered = items.filter((item) => item.id !== id);
  await saveGroceryList(filtered);
}

export async function toggleItemChecked(id: string): Promise<void> {
  const items = await getGroceryList();
  const index = items.findIndex((item) => item.id === id);
  if (index !== -1) {
    items[index].checked = !items[index].checked;
    await saveGroceryList(items);
  }
}

export async function clearCheckedItems(): Promise<void> {
  const items = await getGroceryList();
  const unchecked = items.filter((item) => !item.checked);
  await saveGroceryList(unchecked);
}

// Pantry functions
export async function getPantry(): Promise<GroceryItem[]> {
  try {
    const data = await AsyncStorage.getItem(PANTRY_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error reading pantry:", error);
    return [];
  }
}

export async function savePantry(items: GroceryItem[]): Promise<void> {
  try {
    await AsyncStorage.setItem(PANTRY_KEY, JSON.stringify(items));
  } catch (error) {
    console.error("Error saving pantry:", error);
    throw error;
  }
}

export async function addPantryItem(item: Omit<GroceryItem, "id" | "dateAdded" | "checked">): Promise<GroceryItem> {
  const items = await getPantry();
  const newItem: GroceryItem = {
    ...item,
    id: `pantry-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    checked: false,
    dateAdded: new Date().toISOString(),
  };
  items.push(newItem);
  await savePantry(items);
  return newItem;
}

export async function deletePantryItem(id: string): Promise<void> {
  const items = await getPantry();
  const filtered = items.filter((item) => item.id !== id);
  await savePantry(filtered);
}

export async function updatePantryItem(id: string, updates: Partial<GroceryItem>): Promise<void> {
  const items = await getPantry();
  const index = items.findIndex((item) => item.id === id);
  if (index !== -1) {
    items[index] = { ...items[index], ...updates };
    await savePantry(items);
  }
}

export async function moveToGroceryList(pantryItemId: string): Promise<void> {
  const pantryItems = await getPantry();
  const item = pantryItems.find((i) => i.id === pantryItemId);
  if (item) {
    await addGroceryItem({
      name: item.name,
      category: item.category,
      quantity: item.quantity,
    });
    await deletePantryItem(pantryItemId);
  }
}

export async function moveToPantry(groceryItemId: string): Promise<void> {
  const groceryItems = await getGroceryList();
  const item = groceryItems.find((i) => i.id === groceryItemId);
  if (item) {
    await addPantryItem({
      name: item.name,
      category: item.category,
      quantity: item.quantity,
    });
    await deleteGroceryItem(groceryItemId);
  }
}

export async function moveAllCheckedToPantry(): Promise<number> {
  const groceryItems = await getGroceryList();
  const checkedItems = groceryItems.filter((item) => item.checked);
  
  for (const item of checkedItems) {
    await addPantryItem({
      name: item.name,
      category: item.category,
      quantity: item.quantity,
    });
  }
  
  const uncheckedItems = groceryItems.filter((item) => !item.checked);
  await saveGroceryList(uncheckedItems);
  
  return checkedItems.length;
}

export async function getUserProfile(): Promise<UserProfile> {
  try {
    const data = await AsyncStorage.getItem(USER_PROFILE_KEY);
    return data
      ? JSON.parse(data)
      : { displayName: "", notificationsEnabled: false };
  } catch (error) {
    console.error("Error reading user profile:", error);
    return { displayName: "", notificationsEnabled: false };
  }
}

export async function saveUserProfile(profile: UserProfile): Promise<void> {
  try {
    await AsyncStorage.setItem(USER_PROFILE_KEY, JSON.stringify(profile));
  } catch (error) {
    console.error("Error saving user profile:", error);
    throw error;
  }
}
