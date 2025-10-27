import { Colors, FontWeights } from "@/styles";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

interface CallAvatarProps {
  size?: number;
  name?: string;
  initials?: string;
  showQuestionMark?: boolean;
  backgroundColor?: string;
  textColor?: string;
}

/**
 * Circular avatar component for call screens
 * Shows initials, name initial, or question mark icon
 * @param size - Size of the avatar circle (default: 120)
 * @param name - Contact name (will use first letter as initial)
 * @param initials - Custom initials to display
 * @param showQuestionMark - Show question mark icon instead of initials
 * @param backgroundColor - Custom background color
 * @param textColor - Custom text color
 */
export const CallAvatar: React.FC<CallAvatarProps> = React.memo(
  ({
    size = 120,
    name,
    initials,
    showQuestionMark = false,
    backgroundColor = Colors.borderGray,
    textColor = Colors.navy,
  }) => {
    const displayText = initials || (name ? name.charAt(0).toUpperCase() : "");

    const styles = StyleSheet.create({
      container: {
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor,
        alignItems: "center",
        justifyContent: "center",
        marginVertical: 16,
      },
      text: {
        fontSize: size * 0.4,
        fontWeight: FontWeights.bold,
        color: textColor,
        textAlign: "center",
      },
    });

    return (
      <View style={styles.container}>
        {showQuestionMark ? (
          <MaterialIcons
            name="help-outline"
            size={size * 0.5}
            color={textColor}
          />
        ) : (
          <Text style={styles.text}>{displayText}</Text>
        )}
      </View>
    );
  }
);

CallAvatar.displayName = "CallAvatar";
