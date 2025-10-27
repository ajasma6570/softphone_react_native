import { Colors, FontSizes, FontWeights, Spacing } from "@/styles";
import React from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";

export default function ContactsScreen() {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.white,
    },
    content: {
      flex: 1,
      padding: Spacing.lg,
      justifyContent: "center",
      alignItems: "center",
    },
    title: {
      fontSize: FontSizes.title,
      fontWeight: FontWeights.bold,
      color: Colors.navy,
      marginBottom: Spacing.md,
    },
    subtitle: {
      fontSize: FontSizes.input,
      color: Colors.textGray,
      textAlign: "center",
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Contacts</Text>
        <Text style={styles.subtitle}>
          Contact list will be implemented here
        </Text>
      </View>
    </SafeAreaView>
  );
}
