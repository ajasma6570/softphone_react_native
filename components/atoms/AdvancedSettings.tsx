import { Colors, FontSizes, Spacing } from "@/styles";
import React, { useRef, useState } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { Input } from "./Input";

interface AdvancedSettingsProps {
  server: string;
  onChangeServer: (value: string) => void;
  error?: string;
  isLoading?: boolean;
}

/**
 * Advanced settings display component
 * Collapsible section with animated opacity and STUN/TURN server input
 */
export const AdvancedSettings: React.FC<AdvancedSettingsProps> = React.memo(
  ({ server, onChangeServer, error, isLoading }) => {
    const [expanded, setExpanded] = useState(false);
    const animation = useRef(new Animated.Value(0)).current;

    // Animate opacity on expand/collapse
    React.useEffect(() => {
      Animated.timing(animation, {
        toValue: expanded ? 1 : 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }, [expanded, animation]);

    const rotate = animation.interpolate({
      inputRange: [0, 1],
      outputRange: ["0deg", "180deg"],
    });

    const styles = StyleSheet.create({
      container: {
        marginTop: Spacing.md,
        overflow: "visible",
      },
      header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "flex-start",
        gap: 4,
        width: "100%",
      },
      title: {
        fontSize: 14,
        fontWeight: "600",
        color: "#666",
      },
      animatedContent: {
        opacity: animation,
        paddingHorizontal: 8,
        paddingVertical: 12,
      },
      content: {
        marginTop: Spacing.sm,
      },
      label: {
        fontSize: FontSizes.label,
        color: Colors.textGray,
        fontWeight: "500",
        marginBottom: 12,
      },
      input: {
        borderWidth: 1,
        borderColor: "#E0E0E0",
        borderRadius: 6,
        paddingHorizontal: 12,
        paddingVertical: 8,
        fontSize: FontSizes.input,
        color: Colors.navy,
        backgroundColor: "#fff",
      },
      inputFocused: {
        borderColor: "#6B5DB5",
      },
      // ...existing styles for other fields...
    });

    return (
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.header}
          activeOpacity={0.7}
          onPress={() => setExpanded((prev) => !prev)}
        >
          <Animated.View style={{ transform: [{ rotate }] }}>
            <MaterialCommunityIcons
              name="chevron-down"
              size={24}
              color="#666"
            />
          </Animated.View>
          <Text style={styles.title}>Advanced Settings</Text>
        </TouchableOpacity>
        {
          <Animated.View
            style={styles.animatedContent}
            pointerEvents={expanded ? "auto" : "none"}
          >
            {expanded && (
              <View style={styles.content}>
                <Input
                  label="STUN/TURN Server"
                  value={server}
                  onChangeText={onChangeServer}
                  placeholder="stun:stun.difuse.io:3478"
                  error={error}
                  disabled={isLoading}
                  required
                  keyboardType="url"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
            )}
          </Animated.View>
        }
      </View>
    );
  }
);

AdvancedSettings.displayName = "AdvancedSettings";
