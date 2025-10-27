import { Colors, FontSizes, FontWeights, Opacity } from "@/styles";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

type CallActionType =
  | "mute"
  | "keypad"
  | "speaker"
  | "hold"
  | "end"
  | "answer"
  | "decline";

interface CallActionButtonProps {
  type: CallActionType;
  onPress: () => void;
  isActive?: boolean;
  disabled?: boolean;
  size?: number;
  showLabel?: boolean;
}

/**
 * Circular action button for call screens
 * @param type - Type of action button (determines icon and colors)
 * @param onPress - Press handler function
 * @param isActive - Whether button is in active state (e.g., muted, on hold)
 * @param disabled - Whether button is disabled
 * @param size - Size of the button circle (default: 60)
 * @param showLabel - Whether to show text label below button
 */
export const CallActionButton: React.FC<CallActionButtonProps> = React.memo(
  ({
    type,
    onPress,
    isActive = false,
    disabled = false,
    size = 60,
    showLabel = true,
  }) => {
    const getButtonConfig = () => {
      switch (type) {
        case "mute":
          return {
            icon: isActive ? "mic-off" : "mic",
            label: "Mute",
            backgroundColor: isActive ? Colors.red : Colors.lightGray,
            iconColor: isActive ? Colors.white : Colors.navy,
          };
        case "keypad":
          return {
            icon: "dialpad",
            label: "Keypad",
            backgroundColor: Colors.lightGray,
            iconColor: Colors.navy,
          };
        case "speaker":
          return {
            icon: isActive ? "volume-up" : "volume-down",
            label: "Speaker",
            backgroundColor: isActive ? Colors.difuse : Colors.lightGray,
            iconColor: isActive ? Colors.white : Colors.navy,
          };
        case "hold":
          return {
            icon: isActive ? "play-arrow" : "pause",
            label: isActive ? "Resume" : "Hold",
            backgroundColor: isActive ? Colors.warning : Colors.lightGray,
            iconColor: isActive ? Colors.white : Colors.navy,
          };
        case "end":
          return {
            icon: "call-end",
            label: "End Call",
            backgroundColor: Colors.red,
            iconColor: Colors.white,
          };
        case "answer":
          return {
            icon: "call",
            label: "Answer",
            backgroundColor: Colors.green,
            iconColor: Colors.white,
          };
        case "decline":
          return {
            icon: "call-end",
            label: "Decline",
            backgroundColor: Colors.red,
            iconColor: Colors.white,
          };
        default:
          return {
            icon: "help",
            label: "Unknown",
            backgroundColor: Colors.lightGray,
            iconColor: Colors.navy,
          };
      }
    };

    const config = getButtonConfig();

    const styles = StyleSheet.create({
      container: {
        alignItems: "center",
        justifyContent: "center",
        margin: 8,
      },
      button: {
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: config.backgroundColor,
        alignItems: "center",
        justifyContent: "center",
        opacity: disabled ? Opacity.disabled : 1,
        marginBottom: showLabel ? 8 : 0,
      },
      label: {
        fontSize: FontSizes.small,
        fontWeight: FontWeights.regular,
        color: Colors.navy,
        textAlign: "center",
        marginTop: 4,
      },
    });

    return (
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.button}
          onPress={onPress}
          disabled={disabled}
          activeOpacity={Opacity.pressed}
        >
          <MaterialIcons
            name={config.icon as any}
            size={size * 0.4}
            color={config.iconColor}
          />
        </TouchableOpacity>
        {showLabel && <Text style={styles.label}>{config.label}</Text>}
      </View>
    );
  }
);

CallActionButton.displayName = "CallActionButton";
