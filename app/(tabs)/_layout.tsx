import { HapticTab } from "@/components/haptic-tab";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Tabs, useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const TabsLayout = () => {
  const router = useRouter();
  return (
    <>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
          tabBarButton: HapticTab,
          tabBarStyle: [
            styles.tabBar
          ]
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ color }) => (
              <View style={styles.tabItem}>
                <IconSymbol size={28} name="house.fill" color={color} />
                <Text className="text-[#8E8E93]">Home</Text>
              </View>
            ),
          }}
        />
      </Tabs>
    </>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    borderTopWidth: 1,
    borderWidth: 1,
    elevation: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    position: "absolute",
    paddingHorizontal: 20,
  },
  tabItem: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    minWidth: 60,
  },
});

export default TabsLayout;
