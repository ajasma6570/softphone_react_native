import { ActiveCallScreen } from "@/components/organisms";
import { CallActions, CallInfo } from "@/types/call";
import { router } from "expo-router";
import React from "react";

/**
 * Active call route with sample data - Direct number call showing "12"
 */
export default function ActiveCallDirectScreen() {
  // Sample call data for direct number call
  const callInfo: CallInfo = {
    id: "call-2",
    contact: {
      id: "contact-2",
      phoneNumber: "12",
    },
    direction: "outgoing",
    state: "active",
    startTime: new Date(Date.now() - 32000), // Started 32 seconds ago
    quality: "Good Quality",
    isMuted: false,
    isOnSpeaker: false,
    isOnHold: false,
  };

  // Sample actions
  const actions: CallActions = {
    onMute: () => console.log("Mute toggled"),
    onUnmute: () => console.log("Unmute toggled"),
    onSpeaker: () => console.log("Speaker toggled"),
    onKeypad: () => console.log("Keypad opened"),
    onHold: () => console.log("Call held"),
    onResume: () => console.log("Call resumed"),
    onEndCall: () => {
      console.log("Call ended");
      router.back();
    },
    onAnswer: () => console.log("Call answered"),
    onDecline: () => console.log("Call declined"),
  };

  return (
    <ActiveCallScreen
      callInfo={callInfo}
      actions={actions}
      showFullNumber={false} // This will show just "12"
    />
  );
}
