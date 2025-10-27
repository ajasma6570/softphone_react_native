import {
  AdvancedSettings,
  Button,
  Input,
  PasswordInput,
} from "@/components/atoms";
import { useAuth } from "@/contexts";
import { Colors, FontSizes, Spacing } from "@/styles";
import { LoginFormData, ValidationErrors } from "@/types/auth";
import {
  formatServerUrl,
  hasValidationErrors,
  validateLoginForm,
} from "@/utils/validation";
import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";

/**
 * LoginForm organism component that handles the complete login flow
 */
export const LoginForm: React.FC = React.memo(() => {
  const { login, isLoading, error, clearError } = useAuth();

  // Form state
  const [formData, setFormData] = useState<LoginFormData>({
    server: "pbx.difusedns.com",
    username: "test user",
    password: "12345678",
    stunServer: "",
  });

  // Validation state
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>(
    {}
  );

  /**
   * Updates form field value and clears related validation error
   */
  const updateField = useCallback(
    (field: keyof LoginFormData, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));

      // Clear validation error for this field
      if (validationErrors[field]) {
        setValidationErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors[field];
          return newErrors;
        });
      }

      // Clear auth error when user starts typing
      if (error) {
        clearError();
      }
    },
    [validationErrors, error, clearError]
  );

  /**
   * Handles form submission with validation
   */
  const handleSubmit = useCallback(async () => {
    // Validate form
    const errors = validateLoginForm(formData);

    if (hasValidationErrors(errors)) {
      setValidationErrors(errors);
      return;
    }

    // Clear any existing validation errors
    setValidationErrors({});

    try {
      // Format server URL and prepare credentials
      const credentials = {
        server: formatServerUrl(formData.server),
        username: formData.username.trim(),
        password: formData.password,
        stunServer: formData.stunServer.trim(),
      };

      // Attempt login
      const success = await login(credentials);

      if (success) {
        // Navigate to dialer screen on successful login
        router.replace("/(tabs)");
      } else {
        // Error is handled by context and displayed below
        Alert.alert(
          "Login Failed",
          error ||
            "Unable to connect to server. Please check your credentials and try again.",
          [{ text: "OK" }]
        );
      }
    } catch {
      Alert.alert(
        "Connection Error",
        "Unable to connect to server. Please check your network connection and try again.",
        [{ text: "OK" }]
      );
    }
  }, [formData, login, error]);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    logoSection: {
      alignItems: "center",
      marginBottom: Spacing.xs,
      marginTop: Spacing.xxl,
    },
    subtitle: {
      fontSize: FontSizes.subtitle,
      color: Colors.textGray,
      textAlign: "center",
      marginTop: Spacing.md,
      marginBottom: Spacing.xl,
    },
    formSection: {
      flex: 1,
    },
    buttonSection: {
      marginTop: Spacing.lg,
    },
    errorMessage: {
      fontSize: FontSizes.small,
      color: Colors.error,
      textAlign: "center",
      marginBottom: Spacing.md,
      backgroundColor: "#FFF5F5",
      padding: Spacing.sm,
      borderRadius: 4,
      borderLeftWidth: 3,
      borderLeftColor: Colors.error,
    },
    image: {
      flex: 1,
      width: "100%",
      backgroundColor: "#0553",
    },
  });

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* Logo Section */}
      <View style={styles.logoSection}>
        <Image
          style={{ width: 280, height: 70, alignSelf: "center" }}
          source={require("@/assets/images/logo.svg")}
          contentFit="contain"
          transition={1000}
        />
        <Text style={styles.subtitle}>Connect to your Difuse PBX server</Text>
      </View>

      {/* Form Section */}
      <View style={styles.formSection}>
        {/* Global error message */}
        {error && <Text style={styles.errorMessage}>{error}</Text>}
        {/* Server Input */}
        <Input
          label="Server / Domain"
          value={formData.server}
          onChangeText={(text) => updateField("server", text)}
          placeholder="pbx.difusedns.com"
          error={validationErrors.server}
          disabled={isLoading}
          required
          keyboardType="url"
          autoCapitalize="none"
          autoCorrect={false}
        />
        {/* Username Input */}
        <Input
          label="Username"
          value={formData.username}
          onChangeText={(text) => updateField("username", text)}
          placeholder="Extension or username"
          error={validationErrors.username}
          disabled={isLoading}
          required
          autoCapitalize="none"
          autoCorrect={false}
        />
        {/* Password Input */}
        <PasswordInput
          label="Password"
          value={formData.password}
          onChangeText={(text) => updateField("password", text)}
          placeholder="••••••••"
          error={validationErrors.password}
          disabled={isLoading}
          required
        />
        {/* Advanced Settings */}
        <AdvancedSettings
          server={formData.stunServer}
          onChangeServer={(text) => updateField("stunServer", text)}
          error={validationErrors.stunServer}
          isLoading={isLoading}
        />
      </View>

      {/* Button Section */}
      <View style={styles.buttonSection}>
        <Button
          title="Connect"
          onPress={handleSubmit}
          loading={isLoading}
          disabled={isLoading}
          fullWidth
          size="large"
        />
      </View>
    </KeyboardAvoidingView>
  );
});

LoginForm.displayName = "LoginForm";
