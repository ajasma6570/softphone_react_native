import { CallActionButton, CallAvatar } from "@/components/atoms";
import { Colors, FontSizes, FontWeights, Spacing } from "@/styles";
import { CallActions, CallInfo } from "@/types/call";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

interface IncomingCallScreenProps {
  callInfo: CallInfo;
  actions: CallActions;
}

/**
 * Incoming call screen
 * Shows large avatar, contact name, phone number, and answer/decline buttons
 */
export const IncomingCallScreen: React.FC<IncomingCallScreenProps> = React.memo(
  ({ callInfo, actions }) => {
    const styles = StyleSheet.create({
      container: {
        flex: 1,
        backgroundColor: Colors.navy,
      },
      content: {
        flex: 1,
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: Spacing.xxl,
        paddingHorizontal: Spacing.lg,
      },
      topSection: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
      },
      contactName: {
        fontSize: 32,
        fontWeight: FontWeights.bold,
        color: Colors.white,
        textAlign: "center",
        marginBottom: Spacing.sm,
      },
      phoneNumber: {
        fontSize: FontSizes.subtitle,
        fontWeight: FontWeights.regular,
        color: Colors.lightGray,
        textAlign: "center",
        marginBottom: Spacing.sm,
      },
      viaText: {
        fontSize: FontSizes.label,
        fontWeight: FontWeights.regular,
        color: Colors.lightGray,
        textAlign: "center",
        marginBottom: Spacing.xl,
      },
      bottomSection: {
        width: "100%",
        alignItems: "center",
      },
      actionRow: {
        flexDirection: "row",
        justifyContent: "space-around",
        width: "70%",
        alignItems: "center",
      },
    });

    return (
      <SafeAreaProvider style={styles.container}>
        <View style={styles.content}>
          {/* Top Section with Contact Info */}
          <View style={styles.topSection}>
            <CallAvatar
              size={180}
              name={callInfo.contact.name}
              initials={callInfo.contact.initials}
              backgroundColor={Colors.lightGray}
              textColor={Colors.navy}
            />

            {callInfo.contact.name && (
              <Text style={styles.contactName}>{callInfo.contact.name}</Text>
            )}

            <Text style={styles.phoneNumber}>
              {callInfo.contact.phoneNumber}
            </Text>

            <Text style={styles.viaText}>via Difuse Phone</Text>
          </View>

          {/* Bottom Action Buttons */}
          <View style={styles.bottomSection}>
            <View style={styles.actionRow}>
              <CallActionButton
                type="decline"
                onPress={actions.onDecline}
                size={80}
                showLabel={false}
              />
              <CallActionButton
                type="answer"
                onPress={actions.onAnswer}
                size={80}
                showLabel={false}
              />
            </View>
          </View>
        </View>
      </SafeAreaProvider>
    );
  }
);

IncomingCallScreen.displayName = "IncomingCallScreen";
