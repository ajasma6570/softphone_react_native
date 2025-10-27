import { ActiveCallScreen } from "@/components/organisms";
import { CallActions, CallInfo } from "@/types/call";
import { router } from "expo-router";
import React from "react";

/**
 * Active call route with sample data - Outgoing call showing full phone number
 */
export default function ActiveCallOutgoingScreen() {
  // Sample call data for outgoing call
  const callInfo: CallInfo = {
    id: "call-1",
    contact: {
      id: "contact-1",
      phoneNumber: "+1 (555) 123-4567",
      // No name - shows question mark avatar
    },
    direction: "outgoing",
    state: "active",
    startTime: new Date(Date.now() - 65000), // Started 1 minute 5 seconds ago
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
      showFullNumber={true}
    />
  );
}
