import { Tabs } from "expo-router";
import React from "react";

import { HapticTab } from "@/components/haptic-tab";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="house.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: "Explore",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="paperplane.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profiles"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="person.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="bai5"
        options={{
          title: "Bài 5",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="number.square.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="bai6"
        options={{
          title: "Bài 6",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="paintpalette.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="bai7"
        options={{
          title: "Bài 7",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="checklist" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="bai8"
        options={{
          title: "Bài 8",
          tabBarIcon: ({ color }) => (
            <IconSymbol
              size={28}
              name="arrow.right.square.fill"
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="bai9"
        options={{
          title: "Bài 9",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="square.3.layers.3d" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="bai10"
        options={{
          title: "Bài 10",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="person.3.sequence.fill" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
