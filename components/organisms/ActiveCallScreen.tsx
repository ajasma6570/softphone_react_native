import { CallActionButton, CallAvatar } from "@/components/atoms";
import { Colors, FontSizes, FontWeights, Spacing } from "@/styles";
import { CallActions, CallInfo } from "@/types/call";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

interface ActiveCallScreenProps {
  callInfo: CallInfo;
  actions: CallActions;
  showFullNumber?: boolean;
}

/**
 * Active call screen for outgoing calls
 * Shows quality status, phone number/contact, timer, avatar, and action buttons
 */
export const ActiveCallScreen: React.FC<ActiveCallScreenProps> = React.memo(
  ({ callInfo, actions, showFullNumber = true }) => {
    const [callDuration, setCallDuration] = useState(0);

    // Update call timer
    useEffect(() => {
      if (callInfo.state === "active" && callInfo.startTime) {
        const interval = setInterval(() => {
          const now = new Date();
          const duration = Math.floor(
            (now.getTime() - callInfo.startTime!.getTime()) / 1000
          );
          setCallDuration(duration);
        }, 1000);

        return () => clearInterval(interval);
      }
    }, [callInfo.state, callInfo.startTime]);

    const formatDuration = (seconds: number): string => {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins.toString().padStart(2, "0")}:${secs
        .toString()
        .padStart(2, "0")}`;
    };

    const getDisplayNumber = (): string => {
      if (!showFullNumber && callInfo.contact.phoneNumber) {
        // Show only last few digits or simplified version
        const number = callInfo.contact.phoneNumber;
        if (number.length > 4) {
          return number.slice(-2); // Show last 2 digits for "12"
        }
        return number;
      }
      return callInfo.contact.phoneNumber;
    };

    const getQualityBarColor = (): string => {
      switch (callInfo.quality) {
        case "Good Quality":
          return Colors.green;
        case "Fair Quality":
          return Colors.warning;
        case "Poor Quality":
          return Colors.red;
        default:
          return Colors.textGray;
      }
    };

    const styles = StyleSheet.create({
      container: {
        flex: 1,
        backgroundColor: Colors.white,
      },
      content: {
        flex: 1,
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: Spacing.xl,
        paddingHorizontal: Spacing.lg,
      },
      topSection: {
        alignItems: "center",
        width: "100%",
      },
      statusBar: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: Spacing.lg,
        paddingVertical: Spacing.sm,
        paddingHorizontal: Spacing.md,
        backgroundColor: Colors.lightGray,
        borderRadius: 20,
      },
      qualityDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: Spacing.xs,
      },
      qualityText: {
        fontSize: FontSizes.label,
        fontWeight: FontWeights.semibold,
        color: Colors.navy,
      },
      signalBars: {
        flexDirection: "row",
        alignItems: "flex-end",
        marginLeft: Spacing.sm,
      },
      signalBar: {
        width: 3,
        borderRadius: 1.5,
        backgroundColor: Colors.green,
        marginHorizontal: 1,
      },
      middleSection: {
        alignItems: "center",
        flex: 1,
        justifyContent: "center",
      },
      phoneNumber: {
        fontSize: 32,
        fontWeight: FontWeights.bold,
        color: Colors.navy,
        textAlign: "center",
        marginBottom: Spacing.sm,
      },
      contactName: {
        fontSize: FontSizes.subtitle,
        fontWeight: FontWeights.regular,
        color: Colors.textGray,
        textAlign: "center",
        marginBottom: Spacing.lg,
      },
      timer: {
        fontSize: FontSizes.title,
        fontWeight: FontWeights.semibold,
        color: Colors.navy,
        textAlign: "center",
        marginBottom: Spacing.xl,
      },
      actionsSection: {
        width: "100%",
        alignItems: "center",
      },
      actionRow: {
        flexDirection: "row",
        justifyContent: "space-around",
        width: "100%",
        marginBottom: Spacing.lg,
      },
      bottomActionRow: {
        flexDirection: "row",
        justifyContent: "space-around",
        width: "60%",
      },
    });

    return (
      <SafeAreaProvider style={styles.container}>
        <View style={styles.content}>
          {/* Top Status Bar */}
          <View style={styles.topSection}>
            <View style={styles.statusBar}>
              <View
                style={[
                  styles.qualityDot,
                  { backgroundColor: getQualityBarColor() },
                ]}
              />
              <Text style={styles.qualityText}>
                {callInfo.quality || "Good Quality"}
              </Text>
              <View style={styles.signalBars}>
                <View style={[styles.signalBar, { height: 6 }]} />
                <View style={[styles.signalBar, { height: 9 }]} />
                <View style={[styles.signalBar, { height: 12 }]} />
                <View style={[styles.signalBar, { height: 15 }]} />
              </View>
            </View>
          </View>

          {/* Middle Section */}
          <View style={styles.middleSection}>
            <Text style={styles.phoneNumber}>{getDisplayNumber()}</Text>

            {callInfo.contact.name && (
              <Text style={styles.contactName}>{callInfo.contact.name}</Text>
            )}

            <Text style={styles.timer}>{formatDuration(callDuration)}</Text>

            <CallAvatar
              size={140}
              name={callInfo.contact.name}
              initials={callInfo.contact.initials}
              showQuestionMark={
                !callInfo.contact.name && !callInfo.contact.initials
              }
              backgroundColor={Colors.borderGray}
              textColor={Colors.navy}
            />
          </View>

          {/* Bottom Actions */}
          <View style={styles.actionsSection}>
            <View style={styles.actionRow}>
              <CallActionButton
                type="mute"
                onPress={callInfo.isMuted ? actions.onUnmute : actions.onMute}
                isActive={callInfo.isMuted}
              />
              <CallActionButton type="keypad" onPress={actions.onKeypad} />
              <CallActionButton
                type="speaker"
                onPress={actions.onSpeaker}
                isActive={callInfo.isOnSpeaker}
              />
            </View>

            <View style={styles.bottomActionRow}>
              <CallActionButton
                type="hold"
                onPress={callInfo.isOnHold ? actions.onResume : actions.onHold}
                isActive={callInfo.isOnHold}
              />
              <CallActionButton
                type="end"
                onPress={actions.onEndCall}
                size={70}
              />
            </View>
          </View>
        </View>
      </SafeAreaProvider>
    );
  }
);

ActiveCallScreen.displayName = "ActiveCallScreen";
