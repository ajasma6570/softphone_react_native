import { BorderRadius, Colors, FontSizes, Spacing } from "@/styles";
import React, { useCallback, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

interface PasswordInputProps
  extends Omit<TextInputProps, "style" | "secureTextEntry"> {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  style?: any;
}

/**
 * Password input component with show/hide toggle functionality
 * @param label - Input label text
 * @param value - Input value
 * @param onChangeText - Text change handler
 * @param placeholder - Placeholder text
 * @param error - Error message to display
 * @param disabled - Disable input interaction
 * @param required - Show required indicator
 * @param style - Additional styles
 * @param props - Additional TextInput props
 */
export const PasswordInput: React.FC<PasswordInputProps> = React.memo(
  ({
    label,
    value,
    onChangeText,
    placeholder,
    error,
    disabled = false,
    required = false,
    style,
    ...props
  }) => {
    const [isFocused, setIsFocused] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const handleFocus = useCallback(() => {
      setIsFocused(true);
    }, []);

    const handleBlur = useCallback(() => {
      setIsFocused(false);
    }, []);

    const togglePasswordVisibility = useCallback(() => {
      setIsPasswordVisible(!isPasswordVisible);
    }, [isPasswordVisible]);

    const inputStyles = StyleSheet.create({
      container: {
        marginBottom: Spacing.md,
      },
      label: {
        fontSize: FontSizes.label,
        color: Colors.navy,
        marginBottom: Spacing.xs,
        fontWeight: "500",
      },
      required: {
        color: Colors.error,
      },
      inputContainer: {
        position: "relative",
      },
      input: {
        borderWidth: 1,
        borderColor: error
          ? Colors.error
          : isFocused
          ? Colors.purple
          : Colors.borderGray,
        backgroundColor: disabled ? Colors.borderGray : Colors.lightGray,
        borderRadius: BorderRadius.small,
        paddingVertical: Spacing.sm,
        paddingHorizontal: Spacing.md,
        paddingRight: 48, // Space for the eye icon
        fontSize: FontSizes.input,
        color: disabled ? Colors.textGray : Colors.black,
        minHeight: 48,
      },
      eyeIcon: {
        position: "absolute",
        right: Spacing.md,
        top: "50%",
        transform: [{ translateY: -12 }],
      },
      error: {
        fontSize: FontSizes.small,
        color: Colors.error,
        marginTop: Spacing.xs,
      },
    });

    return (
      <View style={[inputStyles.container, style]}>
        <Text style={inputStyles.label}>
          {label}
          {required && <Text style={inputStyles.required}> *</Text>}
        </Text>
        <View style={inputStyles.inputContainer}>
          <TextInput
            style={inputStyles.input}
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={Colors.textGray}
            secureTextEntry={!isPasswordVisible}
            editable={!disabled}
            onFocus={handleFocus}
            onBlur={handleBlur}
            {...props}
          />
          <TouchableOpacity
            style={inputStyles.eyeIcon}
            onPress={togglePasswordVisibility}
            disabled={disabled}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons
              name={isPasswordVisible ? "eye-off" : "eye"}
              size={24}
              color={disabled ? Colors.textGray : Colors.difuse}
            />
          </TouchableOpacity>
        </View>
        {error && <Text style={inputStyles.error}>{error}</Text>}
      </View>
    );
  }
);

PasswordInput.displayName = "PasswordInput";
