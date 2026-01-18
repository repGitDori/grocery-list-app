import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MyListScreen from "@/screens/MyListScreen";
import { HeaderTitle } from "@/components/HeaderTitle";
import { useScreenOptions } from "@/hooks/useScreenOptions";

export type MyListStackParamList = {
  MyList: undefined;
};

const Stack = createNativeStackNavigator<MyListStackParamList>();

export default function MyListStackNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="MyList"
        component={MyListScreen}
        options={{
          headerTitle: () => <HeaderTitle title="GroceryList" />,
          title: "My Lists",
        }}
      />
    </Stack.Navigator>
  );
}
