import {
  BorderRadius,
  Colors,
  FontSizes,
  FontWeights,
  Opacity,
  Spacing,
} from "@/styles";
import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native";

interface ButtonProps extends Omit<TouchableOpacityProps, "style"> {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary";
  size?: "small" | "medium" | "large";
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: any;
}

/**
 * Reusable button component with different variants and states
 * @param title - Button text
 * @param onPress - Press handler function
 * @param variant - Button style variant
 * @param size - Button size
 * @param loading - Show loading spinner
 * @param disabled - Disable button interaction
 * @param fullWidth - Make button full width
 * @param style - Additional styles
 * @param props - Additional TouchableOpacity props
 */
export const Button: React.FC<ButtonProps> = React.memo(
  ({
    title,
    onPress,
    variant = "primary",
    size = "medium",
    loading = false,
    disabled = false,
    fullWidth = false,
    style,
    ...props
  }) => {
    const isDisabled = disabled || loading;

    const buttonStyles = StyleSheet.create({
      button: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: BorderRadius.medium,
        minHeight: size === "large" ? 48 : size === "medium" ? 44 : 36,
        paddingVertical:
          size === "large"
            ? Spacing.md
            : size === "medium"
            ? Spacing.sm
            : Spacing.xs,
        paddingHorizontal:
          size === "large"
            ? Spacing.lg
            : size === "medium"
            ? Spacing.md
            : Spacing.sm,
        backgroundColor:
          variant === "primary" ? Colors.difuse : Colors.lightGray,
        opacity: isDisabled ? Opacity.disabled : 1,
        width: fullWidth ? "100%" : "auto",
      },
      text: {
        fontSize:
          size === "large"
            ? FontSizes.button
            : size === "medium"
            ? FontSizes.input
            : FontSizes.label,
        fontWeight: FontWeights.semibold,
        color: variant === "primary" ? Colors.white : Colors.navy,
        marginLeft: loading ? Spacing.xs : 0,
      },
    });

    return (
      <TouchableOpacity
        style={[buttonStyles.button, style]}
        onPress={onPress}
        disabled={isDisabled}
        activeOpacity={Opacity.pressed}
        {...props}
      >
        {loading && (
          <ActivityIndicator
            size="small"
            color={variant === "primary" ? Colors.white : Colors.navy}
          />
        )}
        <Text style={buttonStyles.text}>{title}</Text>
      </TouchableOpacity>
    );
  }
);

Button.displayName = "Button";
