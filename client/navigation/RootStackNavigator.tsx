import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { HeaderButton } from "@react-navigation/elements";

import MainTabNavigator from "@/navigation/MainTabNavigator";
import AddItemScreen from "@/screens/AddItemScreen";
import { useScreenOptions } from "@/hooks/useScreenOptions";
import { useTheme } from "@/hooks/useTheme";

export type RootStackParamList = {
  Main: undefined;
  AddItem: { destination?: "shopping" | "pantry" };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootStackNavigator() {
  const screenOptions = useScreenOptions();
  const { theme } = useTheme();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="Main"
        component={MainTabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="AddItem"
        component={AddItemScreen}
        options={({ navigation, route }) => ({
          presentation: "modal",
          headerTitle: route.params?.destination === "pantry" ? "Add to Pantry" : "Add to List",
          headerLeft: () => (
            <HeaderButton onPress={() => navigation.goBack()}>
              <Feather name="x" size={24} color={theme.text} />
            </HeaderButton>
          ),
        })}
      />
    </Stack.Navigator>
  );
}
