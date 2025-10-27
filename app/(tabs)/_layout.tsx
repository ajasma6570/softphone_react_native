import { Tabs } from "expo-router";
import React from "react";

import { HapticTab } from "@/components/haptic-tab";
import { Colors } from "@/styles";
import { Ionicons } from "@expo/vector-icons"; // Add this import

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.difuse,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          backgroundColor: Colors.white,
          borderTopColor: Colors.white,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Recents",
          tabBarIcon: ({ color }) => (
            <Ionicons size={28} name="time" color={color} /> // Use Ionicons for testing
          ),
          tabBarLabel: "Recents",
        }}
      />
      <Tabs.Screen
        name="contacts"
        options={{
          title: "Contacts",
          tabBarIcon: ({ color }) => (
            <Ionicons size={28} name="people" color={color} /> // Use Ionicons for testing
          ),
          tabBarLabel: "Contacts",
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: "Settings",
          tabBarIcon: ({ color }) => (
            <Ionicons size={28} name="settings" color={color} /> // Use Ionicons for testing
          ),
          tabBarLabel: "Settings",
        }}
      />
    </Tabs>
  );
}
