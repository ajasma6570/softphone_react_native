import { LoginForm } from "@/components/organisms";
import { Colors, Spacing } from "@/styles";
import React from "react";
import { ScrollView, StatusBar, StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

/**
 * LoginScreen component - Main container for the login interface
 */
export const LoginScreen: React.FC = () => {
  const styles = StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: Colors.white,
    },
    container: {
      flex: 1,
      backgroundColor: Colors.white,
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      flexGrow: 1,
      padding: Spacing.lg,
      paddingTop: Spacing.xl,
    },
  });

  return (
    <SafeAreaProvider style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={Colors.white}
        translucent={false}
      />
      <View style={styles.container}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <LoginForm />
        </ScrollView>
      </View>
    </SafeAreaProvider>
  );
};

LoginScreen.displayName = "LoginScreen";
