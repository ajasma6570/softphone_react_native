import { router } from "expo-router";
import React from "react";
import { Alert, SafeAreaView, StyleSheet, Text, View } from "react-native";

import { Button, DifuseLogo } from "@/components/atoms";
import { useAuth } from "@/contexts";
import { Colors, FontSizes, FontWeights, Spacing } from "@/styles";

export default function DialerScreen() {
  const { logout, credentials } = useAuth();

  const handleLogout = async () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await logout();
          router.replace("/login");
        },
      },
    ]);
  };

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
    logoSection: {
      alignItems: "center",
      marginBottom: Spacing.xl,
    },
    welcomeText: {
      fontSize: FontSizes.title,
      fontWeight: FontWeights.bold,
      color: Colors.navy,
      textAlign: "center",
      marginBottom: Spacing.md,
    },
    connectionInfo: {
      fontSize: FontSizes.input,
      color: Colors.textGray,
      textAlign: "center",
      marginBottom: Spacing.xl,
    },
    placeholderText: {
      fontSize: FontSizes.input,
      color: Colors.textGray,
      textAlign: "center",
      marginBottom: Spacing.xl,
      fontStyle: "italic",
    },
    logoutSection: {
      width: "100%",
      maxWidth: 300,
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoSection}>
          <DifuseLogo size={80} showText={true} />
        </View>

        <Text style={styles.welcomeText}>Welcome to Difuse Phone</Text>

        {credentials && (
          <Text style={styles.connectionInfo}>
            Connected as: {credentials.username}
            {"\n"}
            Server: {credentials.server}
          </Text>
        )}

        <Text style={styles.placeholderText}>
          Dialer interface will be implemented here
        </Text>

        <View style={styles.logoutSection}>
          <Button
            title="Logout"
            onPress={handleLogout}
            variant="secondary"
            fullWidth
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
