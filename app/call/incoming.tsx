import { IncomingCallScreen } from "@/components/organisms";
import { CallActions, CallInfo } from "@/types/call";
import { router } from "expo-router";
import React from "react";

/**
 * Incoming call route with sample data - Contact with name
 */
export default function IncomingCallContactScreen() {
  // Sample call data for incoming call with contact
  const callInfo: CallInfo = {
    id: "call-3",
    contact: {
      id: "contact-3",
      name: "Alex Thompson",
      phoneNumber: "+1 (555) 789-0123",
      initials: "A",
    },
    direction: "incoming",
    state: "ringing",
  };

  // Sample actions
  const actions: CallActions = {
    onMute: () => console.log("Mute toggled"),
    onUnmute: () => console.log("Unmute toggled"),
    onSpeaker: () => console.log("Speaker toggled"),
    onKeypad: () => console.log("Keypad opened"),
    onHold: () => console.log("Call held"),
    onResume: () => console.log("Call resumed"),
    onEndCall: () => console.log("Call ended"),
    onAnswer: () => {
      console.log("Call answered");
      // Navigate to active call screen
      router.replace("/call/active-outgoing");
    },
    onDecline: () => {
      console.log("Call declined");
      router.back();
    },
  };

  return <IncomingCallScreen callInfo={callInfo} actions={actions} />;
}
